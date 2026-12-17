import React, { useEffect, useRef, useState } from "react";

import { SliderI, ElementI } from "../../types/sliderTypes";

import slider_styles from "./Slider.module.scss";

export const Slider: React.FC<SliderI<number>> = ({
  basicArr, //Зроби, щоб працював для строк
  visibleSlidesAmount,
  width = 100,
  direction,
  isCircular = false,
  delay = 0,
}) => {
  if (visibleSlidesAmount % 2 == 0 || visibleSlidesAmount > basicArr.length) {
    return (
      <p>
        <b>visibleSlidesAmount must be an odd number!</b>
      </p>
    );
  }

  const [virtualArr, setVirtualArr] = useState<ElementI<number>[]>([]);

  const [maxSlides, setMaxSlides] = useState<number>(5);

  const currentViewport = useRef<HTMLDivElement>(null);

  const [sliderViewportGap, setSliderViewportGap] = useState<number>(0);
  const [sliderBlockSize, setSliderBlockSize] = useState<number>(0);
  const [sliderElementSize, setSliderElementSize] = useState<number>(0);

  const [slideSize, setSlideSize] = useState<number>(0);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isSlidingFinished, setIsSlidingFinished] = useState<boolean>(true);
  const [isTranslateSmooth, setIsTranslateSmooth] = useState<boolean>(false);
  // const [isActiveMoveAvailable, setIsActiveMoveAvailable] = useState<boolean>(true);
  // const [isTrackMoveAvailable, setIsTrackMoveAvailable] = useState<boolean>(true);

  const slidingStart = useRef<number>(0);
  const timeStart = useRef<number>(0);

  const cursorStartPosition = useRef<number>(0);

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const [actualShift, setActualShift] = useState<number>(0);
  const [translateShift, setTranslateShift] = useState<number>(0);

  const intervalId = useRef<number | null>(null);
  const delayIntervalId = useRef<number | null>(null);

  // const [currentVicinityIndex, setCurrentVicinityIndex] = useState<number>(0);

  const [cursorSpeed, setCursorSpeed] = useState<number>(0);
  const [maxSpeed, setMaxSpeed] = useState<number>(0);

  //Корегує поточний індекс при кіневому скролі
  const regularIndexCorrection: (position: number) => number = (
    position: number,
  ) => {
    let index = position / slideSize;

    return Math.round(index);
  };

  //Корегує поточний індекс при циклічному скролі
  const cirtularIndexCorrection: (position: number) => number = (
    position: number,
  ) => {
    let index = currentIndex;

    if (position <= -0.5 * slideSize) {
      index = (basicArr.length * slideSize + position) / slideSize;
    } else if (position >= (basicArr.length - 0.5) * slideSize) {
      index = (position - basicArr.length * slideSize) / slideSize;
    } else {
      index = position / slideSize;
    }

    return Math.round(index);
  };

  //Функція корегування поточного індекса шляхом пошуку найближчого індексу
  const indexCorrection: (position: number) => number = (position: number) => {
    if (!slideSize) return currentIndex;

    if (!isCircular) {
      return regularIndexCorrection(position);
    } else {
      return cirtularIndexCorrection(position);
    }
  };

  //Отримання позиції курсора залежно від напрямку осі
  const getCursorPosition = (e: React.PointerEvent) => {
    return direction == "horizontal" ? e.clientX : e.clientY;
  };

  //Зміна прокрутки кінцевого слайдера
  const regularTrackMove: (deltaCursorShift: number) => void = (
    deltaCursorShift,
  ) => {
    const visibleGap = (visibleSlidesAmount - 1) / 2;

    let isActiveMoveAvailable = true;
    let isTrackMoveAvailable = true;

    //Зміна actualShift
    if (actualShift <= 0 && deltaCursorShift < 0) {
      isActiveMoveAvailable = false;
    } else if (
      actualShift >= (basicArr.length - 1) * slideSize &&
      deltaCursorShift > 0
    ) {
      isActiveMoveAvailable = false;
    } else {
      isActiveMoveAvailable = true;
    }

    //Зміна translateShift
    if (actualShift < visibleGap * slideSize) {
      isTrackMoveAvailable = false;
    } else if (actualShift > (basicArr.length - 1 - visibleGap) * slideSize) {
      isTrackMoveAvailable = false;
    } else {
      isTrackMoveAvailable = true;
    }

    //Протидія переходу за грані
    if (translateShift <= 0 && currentIndex > visibleGap) {
      isActiveMoveAvailable = false;
      isTrackMoveAvailable = false;
    } else if (
      translateShift >= (virtualArr.length - visibleSlidesAmount) * slideSize &&
      currentIndex < basicArr.length - 1 - visibleGap
    ) {
      isActiveMoveAvailable = false;
      isTrackMoveAvailable = false;
    }

    if (isActiveMoveAvailable) {
      setActualShift((prev) => prev + deltaCursorShift);
    }

    if (isTrackMoveAvailable) {
      setTranslateShift((prev) => prev + deltaCursorShift);
    }
  };

  //Зміна прокрутки циклічного слайдера
  const circularTrackMove: (deltaCursorShift: number) => void = (
    deltaCursorShift,
  ) => {
    let isActiveMoveAvailable = true;
    let isTrackMoveAvailable = true;

    //Зміна translateShift та actualShift
    if (translateShift <= 0) {
      isTrackMoveAvailable = false;
      isActiveMoveAvailable = false;
    } else if (
      translateShift >
      (virtualArr.length - visibleSlidesAmount) * slideSize
    ) {
      isTrackMoveAvailable = false;
      isActiveMoveAvailable = false;
    }

    if (isActiveMoveAvailable) {
      setActualShift((prev) => prev + deltaCursorShift);
    }

    if (isTrackMoveAvailable) {
      setTranslateShift((prev) => prev + deltaCursorShift);
    }
  };

  //Зміна прокрутки слайдера
  const trackMove = (e: React.PointerEvent) => {
    if (!isDragging) return;

    const deltaCursorShift = cursorStartPosition.current - getCursorPosition(e);

    if (!isCircular) {
      regularTrackMove(deltaCursorShift);
    } else {
      circularTrackMove(deltaCursorShift);
    }

    cursorStartPosition.current = getCursorPosition(e);
  };

  //Функція підвантаження масиву при кінцевому скролі
  const regularArrLoading: (
    leftIndex: number,
    rightIndex: number,
  ) => ElementI<number>[] = (leftIndex, rightIndex) => {
    const newLoadedArr = (arr: ElementI<number>[], pushIndex: number) => {
      if (pushIndex == rightIndex + 1) {
        return arr;
      }

      arr = [...arr, { index: pushIndex, value: basicArr[pushIndex] }];

      return newLoadedArr(arr, pushIndex + 1);
    };

    if (leftIndex < 0) {
      leftIndex = 0;
    }

    if (rightIndex > basicArr.length - 1) {
      rightIndex = basicArr.length - 1;
    }

    return newLoadedArr([], leftIndex);
  };

  //Функція підвантаження масиву при циклічному скролі
  const circularArrLoading: (
    leftIndex: number,
    rightIndex: number,
  ) => ElementI<number>[] = (leftIndex, rightIndex) => {
    const newLoadedArr = (arr: ElementI<number>[], pushIndex: number) => {
      if (pushIndex == rightIndex + 1) {
        return arr;
      }

      if (pushIndex == basicArr.length) {
        pushIndex = 0;
      }

      arr = [...arr, { index: pushIndex, value: basicArr[pushIndex] }];

      return newLoadedArr(arr, pushIndex + 1);
    };

    if (leftIndex < 0) {
      leftIndex = basicArr.length + leftIndex;
    }

    if (rightIndex > basicArr.length - 1) {
      rightIndex = rightIndex - basicArr.length;
    }

    return newLoadedArr([], leftIndex);
  };

  //Функція підвантаження масиву
  const arrLoading: (c_index: number) => ElementI<number>[] = (
    c_index: number,
  ) => {
    let leftIndex = c_index - (visibleSlidesAmount - 1) / 2 - maxSlides;
    let rightIndex = c_index + (visibleSlidesAmount - 1) / 2 + maxSlides;

    if (!isCircular) {
      return regularArrLoading(leftIndex, rightIndex);
    } else {
    }
    return circularArrLoading(leftIndex, rightIndex);
  };

  //Вирівнення зсуву при кінцевому скролі
  const regularShiftAlign = () => {
    const visibleGap = (visibleSlidesAmount - 1) / 2;
    if (currentIndex < visibleGap) {
      setTranslateShift(0);
    } else if (currentIndex > basicArr.length - 1 - visibleGap) {
      setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);
    } else {
      const gap = currentIndex - visibleGap - virtualArr[0].index;
      setTranslateShift(gap * slideSize);
    }
  };

  //Вирівнення зсуву при циклічному скролі
  const circularShiftAlign = () => {
    if (actualShift < 0) {
      setActualShift(basicArr.length * slideSize + actualShift);
    } else if (actualShift > (basicArr.length - 1) * slideSize) {
      setActualShift(actualShift - basicArr.length * slideSize);
    }

    setTranslateShift(maxSlides * slideSize);
  };

  //Функція зміни розміру слайдера
  const resize = () => {
    const viewportWidth = currentViewport.current?.clientWidth;

    if (!viewportWidth) return;
    if (!virtualArr[0]) return;

    const onePartWidth = viewportWidth / visibleSlidesAmount;

    const gap = onePartWidth / 3;
    const blockSize = onePartWidth - gap + gap / visibleSlidesAmount;
    const elementSize = blockSize * 0.6;

    setSliderBlockSize(blockSize);
    setSliderViewportGap(gap);
    setSliderElementSize(elementSize);
    setSlideSize(blockSize + gap);
  };

  //Зміна індекса
  useEffect(() => {
    const index = indexCorrection(actualShift);
    setCurrentIndex(index);
  }, [actualShift]);

  // Зміна максимальної можливої кількості слайдів
  useEffect(() => {
    setMaxSlides(visibleSlidesAmount);
  }, [slideSize]); //Має бути залежним від maxSpeed

  //Оновлення virtualArr
  useEffect(() => {
    setVirtualArr(arrLoading(currentIndex));
  }, [maxSlides, isDragging]);

  //Встановлює вирівнений повний зсув та зсув слайдеру після події pointerUp
  useEffect(() => {
    if (!isDragging) {
      setActualShift(currentIndex * slideSize);
    }
  }, [isDragging]);

  //Зсув треку після оновлення virtualArr чи slideSize
  useEffect(() => {
    if (virtualArr.length == 0) return;

    if (!isCircular) {
      regularShiftAlign();
    } else {
      circularShiftAlign();
    }
  }, [virtualArr, slideSize]);

  //Змінює розмір слайдера при зміні ширини екрану
  useEffect(() => {
    resize();

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, [virtualArr]);

  //Вирівнення actualShift після зміни ширини слайду
  useEffect(() => {
    setActualShift(currentIndex * slideSize);
  }, [slideSize]);

  //Встановлює, чи плавна прокрутки
  // useEffect(() => {
  //   if (isCircular) {
  //     if (
  //       actualShift < visibleSlidesAmount * slideSize ||
  //       actualShift > (visibleSlidesAmount + basicArr.length - 1) * slideSize
  //     ) {
  //       setIsTranslateSmooth(false);
  //     } else {
  //       setIsTranslateSmooth(true);
  //     }
  //   } else {
  //     setIsTranslateSmooth(true);
  //   }
  // }, [isDragging]);

  // //Встановлює повний зсув при змінні розміру слайдера
  // useEffect(() => {
  //   let shift = actualShift;
  //   const index = straightenShift(actualShift);

  //   if (isCircular) {
  //     shift = index + visibleSlidesAmount * slideSize;
  //   } else {
  //     shift = index * slideSize;
  //   }

  //   console.log(actualShift);
  //   setActualShift(shift);
  // }, [slideSize]);

  //Прокрутки декількох слайдів при швидкому скролі
  // useEffect(() => {
  //   let amount = Math.abs(cursorSpeed);

  //   if (amount > 3) {
  //     intervalId.current = setInterval(() => {
  //       if (!isDragging && amount > 0) {
  //         setActualShift(
  //           (prev) =>
  //             prev +
  //             Math.sign(cursorSpeed) * (sliderBlockSize + sliderViewportGap),
  //         );
  //         amount = amount - 1;
  //       }
  //     }, 50);

  //     if (
  //       actualShift >
  //       (sliderBlockSize + sliderViewportGap) * virtualArr.length
  //     ) {
  //       setActualShift(
  //         (sliderBlockSize + sliderViewportGap) * virtualArr.length,
  //       );
  //     }
  //     setCursorSpeed(0);
  //   }

  //   return () => {
  //     clearInterval(intervalId.current!);
  //   };
  // }, [sliderBlockSize, isDragging]);

  //Автоматична циклічна прокрутка
  // useEffect(() => {
  //   if (delay && !isDragging) {
  //     if (currentIndex >= 0 && currentIndex < virtualArr.length - 1) {
  //       delayIntervalId.current = setInterval(() => {
  //         setActualShift((prev) => prev + slideSize);
  //       }, delay);
  //     }
  //   }

  //   return () => {
  //     clearInterval(delayIntervalId.current!);
  //   };
  // }, [slideSize, isDragging, currentIndex]);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
      }}
    >
      <div>
        <p>{virtualArr.length}</p>
        <p>{cursorSpeed}</p>
        <p>{maxSpeed}</p>
        <p>Current Index: {currentIndex}</p>
        <p>last: {(basicArr.length - 1) * slideSize}</p>
        <p>actualShift {actualShift}</p>
        <p>translateShift {translateShift}</p>
        <p>isTranslateSmooth: {String(isTranslateSmooth)}</p>
        <p>Actual: {actualShift}</p>
        <p>Translate: {translateShift}</p>
      </div>
      <div
        ref={currentViewport}
        className={slider_styles.sliderViewport}
        style={{
          width: `${width}%`,
        }}
        onPointerDown={(e: React.PointerEvent) => {
          e.currentTarget.setPointerCapture(e.pointerId); //Це для того, щоб слайдер скролив після виходу за межі тегу

          // timeStart.current = Date.now() / 1000;
          slidingStart.current = cursorStartPosition.current =
            getCursorPosition(e);

          setIsDragging(true);
        }}
        onPointerMove={trackMove}
        onPointerUp={() => {
          setIsDragging(false);
        }}
      >
        <div
          className={slider_styles.sliderTrack}
          style={{
            transform: `translate(${-translateShift}px)`,
            height: `${sliderBlockSize}px`,
            gap: `${sliderViewportGap}px`,
            transitionDuration: `${isTranslateSmooth && !isDragging ? "0.3s" : "0s"}`,
          }}
        >
          {virtualArr.map((slide) => (
            <div
              key={slide.index}
              style={{
                width: `${sliderBlockSize}px`,
                height: `${sliderBlockSize}px`,
              }}
              className={`${slider_styles.block}`}
            >
              <div
                className={`${slider_styles.slide} ${currentIndex == slide.index && slider_styles.activeSlide}`}
                style={{
                  width: `${sliderElementSize}px`,
                  height: `${sliderElementSize}px`,
                  // borderColor: `${currentIndex == slide.id ? "red" : "transparent"}`,
                }}
              >
                <p>{slide.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
