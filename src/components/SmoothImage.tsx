import { useCallback, useLayoutEffect, useRef, useState, type ImgHTMLAttributes } from 'react';

export interface SmoothImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

/**
 * Drop-in <img> replacement that prevents dark/blank load flashes:
 * - Already-cached images immediately paint at opacity-100 on the first frame.
 * - Uncached images fade in smoothly on load without jarring blank flicker.
 */
export function SmoothImage({
  src,
  className = '',
  onLoad,
  onError,
  referrerPolicy = 'no-referrer',
  decoding = 'async',
  ...rest
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  const checkLoaded = useCallback((el: HTMLImageElement | null) => {
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  useLayoutEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <img
      {...rest}
      ref={(el) => {
        imgRef.current = el;
        checkLoaded(el);
      }}
      src={src}
      referrerPolicy={referrerPolicy}
      decoding={decoding}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      className={`${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}
