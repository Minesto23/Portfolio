import { useEffect, useRef, useState } from 'react';

const useIntersectionObserver = ({ threshold = 0.1, rootMargin = '0px' } = {}) => {
    const elementRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const currentElement = elementRef.current;
        if (!currentElement) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(currentElement);
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(currentElement);

        return () => {
            observer.unobserve(currentElement);
        };
    }, [threshold, rootMargin]);

    return [elementRef, isVisible];
};

export default useIntersectionObserver;
