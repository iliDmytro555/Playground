import React, {
  act,
  useDeferredValue,
  useEffect,
  useRef,
  useState,
} from "react";

import { SliderI, ElementI } from "../../types/sliderTypes";

import slider_styles from "./Slider.module.scss";
import { EvalSourceMapDevToolPlugin } from "webpack";

export const Slider: React.FC<SliderI<number>> = ({
  basicArr, //Зроби, щоб працював для строк
  visibleSlidesAmount,
  width = 100,
  direction,
  isCircular = false,
  delay = 0,
}) => {
  // const vicinityWidth = 9; //НЕПАРНЕ ЗНАЧЕННЯ

  const [virtualArr, setVirtualArr] = useState<ElementI<number>[]>([]);

  const [maxSlides, setMaxSlides] = useState<number>(0);

  const currentViewport = useRef<HTMLDivElement>(null);

  const [sliderViewportGap, setSliderViewportGap] = useState<number>(0);
  const [sliderBlockSize, setSliderBlockSize] = useState<number>(0);
  const [sliderElementSize, setSliderElementSize] = useState<number>(0);

  const [slideSize, setSlideSize] = useState<number>(0);

  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isSlidingFinished, setIsSlidingFinished] = useState<boolean>(true);
  const [isTranslateSmooth, setIsTranslateSmooth] = useState<boolean>(false);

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

  const regularIndexCorrection: (position: number) => number = (
    position: number,
  ) => {
    const lastIndex = basicArr.length - 1;
    let index = currentIndex;

    if (position >= basicArr.length * slideSize) {
      index = (lastIndex * slideSize) / slideSize;
    } else {
      index = position / slideSize;
    }

    return Math.round(index);
  };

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

  //Функція пошуку найближчого індексу та вирівнення зсуву треку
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

  //Зміна кінцевої прокрутки
  const regularTrackMove: (deltaCursorShift: number) => void = (
    deltaCursorShift,
  ) => {
    const visibleGap = (visibleSlidesAmount - 1) / 2;

    //Зміна actualShift
    if (actualShift < 0) {
      setActualShift(0);
    } else if (actualShift > (basicArr.length - 1) * slideSize) {
      setActualShift((basicArr.length - 1) * slideSize);
    } else {
      setActualShift((prev) => prev + deltaCursorShift);
    }

    //Зміна translateShift
    if (actualShift < visibleGap * slideSize) {
      setTranslateShift(0);
    } else if (actualShift > (basicArr.length - 1 - visibleGap) * slideSize) {
      setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);
    } else {
      setTranslateShift((prev) => prev + deltaCursorShift);
    }

    //Протидія переходу за грані
    if (translateShift < 0 && currentIndex > visibleGap) {
      setTranslateShift(0);
      setActualShift(currentIndex * slideSize);
    } else if (
      translateShift > (virtualArr.length - visibleSlidesAmount) * slideSize &&
      currentIndex < basicArr.length - 1 - visibleGap
    ) {
      setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);
      setActualShift(currentIndex * slideSize);
    }
  };

  //Зміна цциклічної прокрутки
  const circularTrackMove: (deltaCursorShift: number) => void = (
    deltaCursorShift,
  ) => {
    //Зміна translateShift та actualShift
    if (translateShift < 0) {
      setTranslateShift(0);
      setActualShift(actualShift);
    } else if (
      translateShift >
      (virtualArr.length - visibleSlidesAmount) * slideSize
    ) {
      setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);
      setActualShift(actualShift);
    } else {
      setActualShift((prev) => prev + deltaCursorShift);
    }

    setTranslateShift((prev) => prev + deltaCursorShift);
  };

  //Зміна прокрутки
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

  //Зміна максимальної можливої кількості слайдів
  useEffect(() => {
    setMaxSlides(5);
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

  //Зсув треку після оновлення virtualArr
  useEffect(() => {
    if (virtualArr.length == 0) return;

    if (!isCircular) {
      regularShiftAlign();
    } else {
      circularShiftAlign();
    }
  }, [virtualArr]);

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

  //Змінює розмір слайдера при зміні ширини екрану
  useEffect(() => {
    resize();

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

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
        <p>{cursorSpeed}</p>
        <p>{maxSpeed}</p>
        <p>Current Index: {currentIndex}</p>
        <p>last: {(basicArr.length - 1) * slideSize}</p>
        <p>actualShift {actualShift}</p>
        <p>translateShift {translateShift}</p>
        <p>isTranslateSmooth: {String(isTranslateSmooth)}</p>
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
