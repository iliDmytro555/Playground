import React, { ReactElement, useEffect, useRef, useState } from "react";

import { SliderI, ElementI } from "../../types/sliderTypes";

import slider_styles from "./Slider.module.scss";

export const Slider: React.FC<SliderI<number>> = ({
  arr, //Зроби, щоб працював для строк
  visibleSlidesAmount,
  width = 100,
  direction,
  isCircular = false,
  delay = 0,
}) => {
  // const vicinityWidth = 9; //НЕПАРНЕ ЗНАЧЕННЯ

  const [vicinityArr, setVicinityArr] = useState<ElementI<number>[]>([]);

  const currentViewport = useRef<HTMLDivElement>(null);

  const [sliderViewportGap, setSliderViewportGap] = useState<number>(0);

  const [sliderBlockSize, setSliderBlockSize] = useState<number>(0);
  const [sliderElementSize, setSliderElementSize] = useState<number>(0);

  const [isActive, setIsActive] = useState<boolean>(false);
  const [isTranslateSmooth, setIsTranslateSmooth] = useState<boolean>(true);

  const slidingStart = useRef<number>(0);
  const timeStart = useRef<number>(0);

  const cursorStartPosition = useRef<number>(0);

  const [currentIndex, setCurrentIndex] = useState<number>(
    isCircular ? visibleSlidesAmount : 0,
  );

  const [totalShift, setTotalShift] = useState<number>(0);
  const [trackTranslate, setTrackTranslate] = useState<number>(0);

  const intervalId = useRef<number | null>(null);
  const delayIntervalId = useRef<number | null>(null);

  // const [currentVicinityIndex, setCurrentVicinityIndex] = useState<number>(0);

  const [cursorSpeed, setCursorSpeed] = useState<number>(0);
  const [maxSpeed, setMaxSpeed] = useState<number>(0);

  //Функція пошуку найближчого індексу та вирівнення зсуву треку
  const straighten: (position: number) => number = (position: number) => {
    const slideWidth = sliderBlockSize + sliderViewportGap;

    if (position > slideWidth / 2) {
      return Math.round(position / slideWidth);
    } else {
      return 0;
    }
  };

  //Функція зміни слайдера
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
  };

  //Функція зсуву при незацикоеній прокрутці
  const regularShift = () => {
    const centralIndex = (visibleSlidesAmount - 1) / 2;
    const slideWidth = sliderBlockSize + sliderViewportGap;

    if (
      totalShift >= centralIndex * slideWidth &&
      totalShift <= (vicinityArr.length - 1 - centralIndex) * slideWidth
    ) {
      setTrackTranslate(totalShift - centralIndex * slideWidth);
    }

    const index = straighten(totalShift);

    if (index < 0) {
      setCurrentIndex(0);
    } else if (index > vicinityArr.length - 1) {
      setCurrentIndex(vicinityArr.length - 1);
    } else {
      setCurrentIndex(index);
    }
  };

  //Функція зсуву при зацикленій прокрутці
  const circularShift = () => {
    const centralIndex = (visibleSlidesAmount - 1) / 2;
    const slideWidth = sliderBlockSize + sliderViewportGap;
    const index = straighten(totalShift);
    let basicIndex: number = 0;

    if (!isActive) {
      if (totalShift < visibleSlidesAmount * slideWidth) {
        basicIndex = arr.length + index;
        setTotalShift(basicIndex * slideWidth);
      } else if (
        totalShift >
        (visibleSlidesAmount + arr.length - 1) * slideWidth
      ) {
        basicIndex = index - arr.length;
        setTotalShift(basicIndex * slideWidth);
      }
    }

    setCurrentIndex(straighten(totalShift));
    setTrackTranslate(totalShift - centralIndex * slideWidth);
  };

  //Встановлює початкове значення vicinityArr при першому рендері
  useEffect(() => {
    let newArr: ElementI<number>[] = [];

    if (isCircular) {
      newArr = arr.map((el, index) => ({ id: index, value: el }));

      newArr = [
        ...newArr.slice(newArr.length - visibleSlidesAmount, newArr.length),
        ...newArr,
        ...newArr.slice(0, visibleSlidesAmount),
      ];

      newArr = newArr.map((el, index) => ({ ...el, id: index }));

      setCurrentIndex(visibleSlidesAmount);
    } else {
      newArr = arr.map((el, index) => ({ id: index, value: el }));

      setCurrentIndex(0);
    }

    setVicinityArr(newArr);
  }, []);

  //Змінює розмір слайдера при зміні ширини екрану
  useEffect(() => {
    resize();
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  //Встановлює повний зсув при змінні розміру слайдера
  useEffect(() => {
    let shift = totalShift;

    if (isCircular) {
      shift =
        currentIndex +
        visibleSlidesAmount * (sliderBlockSize + sliderViewportGap);
    } else {
      shift = currentIndex * (sliderBlockSize + sliderViewportGap);
    }

    setTotalShift(shift);
  }, [sliderBlockSize]);

  //Виконує прокрутку залежно від її типу
  useEffect(() => {
    isCircular ? circularShift() : regularShift();
  }, [totalShift, isActive, vicinityArr, currentIndex]);

  //Встановлює, чи плавна прокрутки
  useEffect(() => {
    const slideWidth = sliderBlockSize + sliderViewportGap;

    if (isCircular) {
      if (
        totalShift < visibleSlidesAmount * slideWidth ||
        totalShift > (visibleSlidesAmount + arr.length - 1) * slideWidth
      ) {
        setIsTranslateSmooth(false);
      } else {
        setIsTranslateSmooth(true);
      }
    } else {
      setIsTranslateSmooth(true);
    }
  }, [isActive]);

  //Встановлює вирівнений повний зсув та зсув слайдеру після події pointerUp
  useEffect(() => {
    if (!isActive) {
      const index = straighten(totalShift);
      const slideWidth = sliderBlockSize + sliderViewportGap;

      const centralIndex = (visibleSlidesAmount - 1) / 2;

      setTotalShift(index * slideWidth);

      if (index < centralIndex) {
        setTrackTranslate(0);
      } else if (index > vicinityArr.length - 1 - centralIndex) {
        setTrackTranslate(
          slideWidth * (vicinityArr.length - visibleSlidesAmount),
        );
      } else {
        setTrackTranslate((index - centralIndex) * slideWidth);
      }
    }
  }, [isActive]);

  //Прокрутки декількох слайдів при швидкому скролі
  useEffect(() => {
    let amount = Math.abs(cursorSpeed);

    if (amount > 3) {
      intervalId.current = setInterval(() => {
        if (!isActive && amount > 0) {
          setTotalShift(
            (prev) =>
              prev +
              Math.sign(cursorSpeed) * (sliderBlockSize + sliderViewportGap),
          );
          amount = amount - 1;
        }
      }, 50);

      if (
        totalShift >
        (sliderBlockSize + sliderViewportGap) * vicinityArr.length
      ) {
        setTotalShift(
          (sliderBlockSize + sliderViewportGap) * vicinityArr.length,
        );
      }
      setCursorSpeed(0);
    }

    return () => {
      clearInterval(intervalId.current!);
    };
  }, [sliderBlockSize, isActive]);

  //Автоматична циклічна прокрутка
  useEffect(() => {
    if (delay && !isActive) {
      if (currentIndex >= 0 && currentIndex < vicinityArr.length - 1) {
        delayIntervalId.current = setInterval(() => {
          setTotalShift((prev) => prev + sliderBlockSize + sliderViewportGap);
        }, delay);
      }
    }

    return () => {
      clearInterval(delayIntervalId.current!);
    };
  }, [sliderBlockSize, isActive, currentIndex]);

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
        <p>TotalShift {totalShift}</p>
      </div>
      <div
        ref={currentViewport}
        className={slider_styles.sliderViewport}
        style={{
          width: `${width}%`,
        }}
        onPointerDown={(e) => {
          timeStart.current = Date.now() / 1000;
          slidingStart.current = cursorStartPosition.current = e.pageX;

          setIsActive(true);
        }}
        onPointerMove={(e) => {
          if (isActive) {
            const slidingShift = e.pageX - slidingStart.current;
            const deltaTime = Date.now() / 1000 - timeStart.current;
            const velocity_pxPerSec = slidingShift / deltaTime;
            const velocity_slidesPerSec = Math.round(
              velocity_pxPerSec / (sliderBlockSize + sliderViewportGap) / 7,
            );

            setCursorSpeed(-velocity_slidesPerSec);

            timeStart.current = Date.now() / 1000;
            slidingStart.current = e.pageX;

            const slideWidth = sliderBlockSize + sliderViewportGap;
            const deltaCursorShift = cursorStartPosition.current - e.clientX;

            if (totalShift < 0) {
              setTotalShift(0);
            } else if (totalShift > slideWidth * (vicinityArr.length - 1)) {
              setTotalShift(slideWidth * (vicinityArr.length - 1));
            } else {
              setTotalShift((prev) => prev + deltaCursorShift);
            }

            cursorStartPosition.current = e.pageX;
          }
        }}
        onPointerUp={() => {
          setIsActive(false);
          // if (cursorSpeed > 10) {
          //   setTotalShift((prev) => {
          //     return prev + cursorSpeed * (sliderBlockSize + sliderViewportGap);
          //   });
          // }
        }}
      >
        <div
          className={slider_styles.sliderTrack}
          style={{
            transform: `translate(${-trackTranslate}px)`,
            height: `${sliderBlockSize}px`,
            gap: `${sliderViewportGap}px`,
            transitionDuration: `${isTranslateSmooth && !isActive ? "0.3s" : "0s"}`,
          }}
        >
          {vicinityArr.map((slide) => (
            <div
              key={slide.id}
              style={{
                width: `${sliderBlockSize}px`,
                height: `${sliderBlockSize}px`,
              }}
              className={`${slider_styles.block}`}
            >
              <div
                className={`${slider_styles.slide} ${currentIndex == slide.id && slider_styles.activeSlide}`}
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
