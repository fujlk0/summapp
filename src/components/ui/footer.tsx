export const Footer = () => {
  return (
    <footer className="mt-auto flex-1 border-t border-gray-300 bg-gray-50 px-6 py-8">
      <div className="mx-auto max-w-4xl gap-2 ">
        <div className="relative pb-[56.25%] h-0">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/li0nqM1ww_8?si=xBV4s1cGStvnlAMp&autoplay=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        <div className="text-center">
          <div className="mb-3 text-sm sm:gap-6 gap-2 font-medium text-gray-800">
            Так для справки - работа сделана идиотом.
          </div>
          <div className="flex flex-col items-center justify-center gap-2 text-sm text-gray-800 sm:flex-row sm:gap-6">
            <p>Сделал Зимин Николай</p>
            <p>ИВТб22о-1</p>
            <p>Beamer boy GBC</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
