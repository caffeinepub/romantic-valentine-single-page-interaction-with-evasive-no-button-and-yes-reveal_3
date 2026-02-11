import { useState, useCallback, RefObject } from 'react';

interface UseEvasiveNoButtonProps {
  containerRef: RefObject<HTMLDivElement | null>;
  yesButtonRef: RefObject<HTMLButtonElement | null>;
  questionRef: RefObject<HTMLDivElement | null>;
}

interface Position {
  left: number;
  top: number;
}

export function useEvasiveNoButton({
  containerRef,
  yesButtonRef,
  questionRef,
}: UseEvasiveNoButtonProps) {
  const [position, setPosition] = useState<Position>({ left: 50, top: 70 });

  const calculateSafePosition = useCallback((): Position => {
    if (!containerRef.current) return position;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    
    // Button dimensions (approximate)
    const buttonWidth = 150;
    const buttonHeight = 60;
    const padding = 20;

    // Get exclusion zones
    const yesButtonRect = yesButtonRef.current?.getBoundingClientRect();
    const questionRect = questionRef.current?.getBoundingClientRect();

    let attempts = 0;
    const maxAttempts = 50;

    while (attempts < maxAttempts) {
      // Generate random position within container bounds
      const maxLeft = containerRect.width - buttonWidth - padding;
      const maxTop = containerRect.height - buttonHeight - padding;
      
      const newLeft = Math.random() * maxLeft + padding;
      const newTop = Math.random() * maxTop + padding;

      // Check if position overlaps with Yes button
      let overlapsYes = false;
      if (yesButtonRect) {
        const yesLeft = yesButtonRect.left - containerRect.left;
        const yesTop = yesButtonRect.top - containerRect.top;
        const yesRight = yesLeft + yesButtonRect.width;
        const yesBottom = yesTop + yesButtonRect.height;

        overlapsYes = !(
          newLeft + buttonWidth < yesLeft - padding ||
          newLeft > yesRight + padding ||
          newTop + buttonHeight < yesTop - padding ||
          newTop > yesBottom + padding
        );
      }

      // Check if position overlaps with question
      let overlapsQuestion = false;
      if (questionRect) {
        const qLeft = questionRect.left - containerRect.left;
        const qTop = questionRect.top - containerRect.top;
        const qRight = qLeft + questionRect.width;
        const qBottom = qTop + questionRect.height;

        overlapsQuestion = !(
          newLeft + buttonWidth < qLeft - padding ||
          newLeft > qRight + padding ||
          newTop + buttonHeight < qTop - padding ||
          newTop > qBottom + padding
        );
      }

      if (!overlapsYes && !overlapsQuestion) {
        return { left: newLeft, top: newTop };
      }

      attempts++;
    }

    // Fallback: place at bottom right
    return {
      left: containerRect.width - buttonWidth - padding * 2,
      top: containerRect.height - buttonHeight - padding * 2,
    };
  }, [containerRef, yesButtonRef, questionRef, position]);

  const moveButton = useCallback(() => {
    const newPosition = calculateSafePosition();
    setPosition(newPosition);
  }, [calculateSafePosition]);

  const handlePointerEnter = useCallback(() => {
    moveButton();
  }, [moveButton]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const containerRect = container.getBoundingClientRect();
    
    // Calculate button position relative to container
    const buttonLeft = position.left;
    const buttonTop = position.top;
    const buttonWidth = 150;
    const buttonHeight = 60;

    // Mouse position relative to container
    const mouseX = e.clientX - containerRect.left;
    const mouseY = e.clientY - containerRect.top;

    // Check if mouse is near the button (within 100px)
    const distanceX = Math.abs(mouseX - (buttonLeft + buttonWidth / 2));
    const distanceY = Math.abs(mouseY - (buttonTop + buttonHeight / 2));
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < 100) {
      moveButton();
    }
  }, [position, containerRef, moveButton]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    moveButton();
  }, [moveButton]);

  const handleClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    moveButton();
  }, [moveButton]);

  return {
    noButtonStyle: {
      left: `${position.left}px`,
      top: `${position.top}px`,
    },
    noButtonHandlers: {
      onPointerEnter: handlePointerEnter,
      onPointerMove: handlePointerMove,
      onTouchStart: handleTouchStart,
      onClick: handleClick,
    },
  };
}
