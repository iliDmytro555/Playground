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

  //Функція пошуку найближчого індексу та вирівнення зсуву треку
  const straightenShift: (position: number) => number = (position: number) => {
    const lastIndex = basicArr.length - 1;
    let index = currentIndex;

    if (!slideSize) return position;

    if (!isCircular) {
      if (position >= basicArr.length * slideSize) {
        index = (lastIndex * slideSize) / slideSize;
      } else {
        index = position / slideSize;
      }
    } else {
      if (position <= -0.5 * slideSize) {
        index = (basicArr.length * slideSize + position) / slideSize;
      } else if (position >= (basicArr.length - 0.5) * slideSize) {
        index = (position - basicArr.length * slideSize) / slideSize;
      } else {
        index = position / slideSize;
      }
    }

    return Math.round(index);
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

  //Отримання позиції курсора залежно від напрямку осі
  const getCursorPosition = (e: React.PointerEvent) => {
    return direction == "horizontal" ? e.clientX : e.clientY;
  };

  const cursorMove = (e: React.PointerEvent) => {
    if (isDragging) {
      const deltaCursorShift =
        cursorStartPosition.current - getCursorPosition(e);

      const visibleGap = (visibleSlidesAmount - 1) / 2;

      if (!isCircular) {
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
        } else if (
          actualShift >
          (basicArr.length - 1 - visibleGap) * slideSize
        ) {
          setTranslateShift(
            (virtualArr.length - visibleSlidesAmount) * slideSize,
          );
        } else {
          setTranslateShift((prev) => prev + deltaCursorShift);
        }

        //Протидія переходу за грані
        if (translateShift < 0 && currentIndex > visibleGap) {
          setTranslateShift(0);
          setActualShift(currentIndex * slideSize);
        } else if (
          translateShift >
            (virtualArr.length - visibleSlidesAmount) * slideSize &&
          currentIndex < basicArr.length - 1 - visibleGap
        ) {
          setTranslateShift(
            (virtualArr.length - visibleSlidesAmount) * slideSize,
          );
          setActualShift(currentIndex * slideSize);
        }
      } else {
        //Зміна translateShift та actualShift
        if (translateShift < 0) {
          setTranslateShift(0);
          setActualShift(actualShift);
        } else if (
          translateShift >
          (virtualArr.length - visibleSlidesAmount) * slideSize
        ) {
          setTranslateShift(
            (virtualArr.length - visibleSlidesAmount) * slideSize,
          );
          setActualShift(actualShift);
        } else {
          setActualShift((prev) => prev + deltaCursorShift);
        }

        setTranslateShift((prev) => prev + deltaCursorShift);
      }

      cursorStartPosition.current = getCursorPosition(e);
    }
  };

  //Функція зсуву при незацикоеній прокрутці
  // const regularTrackShift = () => {
  //   const centralIndex = (visibleSlidesAmount - 1) / 2;

  //   if (actualShift < centralIndex * slideSize) {
  //     setTranslateShift(0);
  //   } else if (actualShift > (basicArr.length - 1 - centralIndex) * slideSize) {
  //     setTranslateShift((virtualArr.length - visibleSlidesAmount) * slideSize);
  //   } else {
  //     setTranslateShift(actualShift - centralIndex * slideSize);
  //   }
  // };

  // //Функція зсуву при зацикленій прокрутці
  // const circularTrackShift = () => {
  //   const centralIndex = (visibleSlidesAmount - 1) / 2;

  //   setTranslateShift(actualShift - centralIndex * slideSize);
  // };

  // const trackShift = () => {
  //   return isCircular ? circularTrackShift() : regularTrackShift();
  // };

  //Функція підвантаження масиву
  const loadArr: (c_index: number) => ElementI<number>[] = (
    c_index: number,
  ) => {
    const lastBasicArrIndex = basicArr.length - 1;

    let leftIndex = c_index - (visibleSlidesAmount - 1) / 2 - maxSlides;
    let rightIndex = c_index + (visibleSlidesAmount - 1) / 2 + maxSlides;

    const newLoadedArr = (arr: ElementI<number>[], pushIndex: number) => {
      if (pushIndex == rightIndex + 1) {
        return arr;
      }

      if (isCircular && pushIndex == basicArr.length) {
        pushIndex = 0;
      }

      arr = [...arr, { index: pushIndex, value: basicArr[pushIndex] }];

      return newLoadedArr(arr, pushIndex + 1);
    };

    if (!isCircular) {
      if (leftIndex < 0) {
        leftIndex = 0;
      }

      if (rightIndex > lastBasicArrIndex) {
        rightIndex = lastBasicArrIndex;
      }
    } else {
      if (leftIndex < 0) {
        leftIndex = basicArr.length + leftIndex;
      }

      if (rightIndex > lastBasicArrIndex) {
        rightIndex = rightIndex - basicArr.length;
      }
    }

    return newLoadedArr([], leftIndex);
  };

  // //Виконує прокрутку залежно від її типу
  // useEffect(() => {
  //   trackShift();

  //   const index = straightenShift(actualShift);
  //   setCurrentIndex(index);
  // }, [actualShift]);

  // useEffect(() => {
  //   if (virtualArr.length == 0) return;

  //   setActualShift(currentIndex * slideSize);
  // }, [virtualArr]);

  //Зміна індекса
  useEffect(() => {
    const index = straightenShift(actualShift);
    setCurrentIndex(index);
  }, [actualShift]);

  //Зміна максимальної можливої кількості слайдів
  useEffect(() => {
    setMaxSlides(5);
  }, [slideSize]); //Має бути залежним від maxSpeed

  //Оновлення virtualArr
  useEffect(() => {
    setVirtualArr(loadArr(currentIndex));
  }, [maxSlides, isDragging]);

  //Встановлює вирівнений повний зсув та зсув слайдеру після події pointerUp
  useEffect(() => {
    let shift = actualShift;

    if (!isDragging) {
      const index = straightenShift(shift);
      setActualShift(index * slideSize); //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! МОЖНА ВИКОРИСТАТИ ПРОСТО currentIndex ЗАМІСТЬ index //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    }
  }, [isDragging]);

  //Зсув треку після оновлення virtualArr
  useEffect(() => {
    const visibleGap = (visibleSlidesAmount - 1) / 2;

    if (virtualArr.length == 0) return;

    if (!isCircular) {
      if (currentIndex < visibleGap) {
        setTranslateShift(0);
      } else if (currentIndex > basicArr.length - 1 - visibleGap) {
        setTranslateShift(
          (virtualArr.length - visibleSlidesAmount) * slideSize,
        );
      } else {
        const gap = currentIndex - visibleGap - virtualArr[0].index;
        setTranslateShift(gap * slideSize);
      }
    } else {
      if (actualShift < 0) {
        setActualShift(basicArr.length * slideSize + actualShift);
      } else if (actualShift > (basicArr.length - 1) * slideSize) {
        setActualShift(actualShift - basicArr.length * slideSize);
      }

      setTranslateShift(maxSlides * slideSize);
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
        onPointerMove={cursorMove}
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
