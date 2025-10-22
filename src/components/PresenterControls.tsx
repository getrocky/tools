import { useCallback, useEffect, useState } from 'react';

type VendorFullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
};

type VendorFullscreenDocument = Document & {
  webkitExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
};

const requestFullscreen = () => {
  const element = document.documentElement as VendorFullscreenElement;
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.webkitRequestFullscreen) {
    element.webkitRequestFullscreen();
  } else if (element.mozRequestFullScreen) {
    element.mozRequestFullScreen();
  } else if (element.msRequestFullscreen) {
    element.msRequestFullscreen();
  }
};

const exitFullscreen = () => {
  const vendorDocument = document as VendorFullscreenDocument;
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (vendorDocument.webkitExitFullscreen) {
    vendorDocument.webkitExitFullscreen();
  } else if (vendorDocument.mozCancelFullScreen) {
    vendorDocument.mozCancelFullScreen();
  } else if (vendorDocument.msExitFullscreen) {
    vendorDocument.msExitFullscreen();
  }
};

export const PresenterControls = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      requestFullscreen();
    }
  }, [isFullscreen]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const vendorDocument = document as VendorFullscreenDocument;
      const fullscreenElement =
        document.fullscreenElement || vendorDocument.webkitFullscreenElement || vendorDocument.mozFullScreenElement;
      setIsFullscreen(Boolean(fullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange as EventListener);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange as EventListener);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange as EventListener);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange as EventListener);
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed right-6 top-6 z-50 flex items-center gap-3 md:right-10 md:top-10">
      <button
        type="button"
        onClick={toggleFullscreen}
        className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gray-300 transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:text-white"
      >
        {isFullscreen ? '退出全屏' : '全屏模式'}
      </button>
      <button
        type="button"
        onClick={handlePrint}
        className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-gray-300 transition-all duration-300 hover:border-primary hover:bg-primary/20 hover:text-white"
      >
        导出 PDF
      </button>
    </div>
  );
};
