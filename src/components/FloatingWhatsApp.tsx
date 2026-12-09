import React from 'react';
import { buildWhatsAppUrl } from '../data/collections';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello Jiya Collection, I would like to enquire about your clothing collection.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Jiya Collection on WhatsApp"
      className="fixed bottom-5 right-5 z-50 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-lg hover:shadow-xl transition-transform duration-200 hover:scale-105 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#541B3B]"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.256.59 4.456 1.71 6.394L3.092 28.8l6.582-1.726A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.796-5.738 12.796-12.8 0-7.062-5.736-12.8-12.796-12.8Zm0 23.438a10.6 10.6 0 0 1-5.41-1.482l-.388-.23-3.906 1.024 1.042-3.808-.252-.4A10.58 10.58 0 0 1 5.362 16c0-5.868 4.774-10.642 10.642-10.642 5.866 0 10.638 4.774 10.638 10.642 0 5.868-4.772 10.638-10.638 10.638Zm5.834-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.722.16-.214.32-.828 1.04-1.014 1.254-.188.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.586-.952-.848-1.594-1.896-1.78-2.216-.188-.32-.02-.494.14-.652.144-.144.32-.374.48-.562.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.736-.99-2.376-.26-.624-.524-.54-.722-.55-.186-.01-.4-.01-.614-.01-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.574 1.148 3.096 1.308 3.31.16.214 2.258 3.446 5.47 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.014.128.614-.092 1.894-.774 2.162-1.522.266-.748.266-1.39.186-1.522-.08-.134-.294-.214-.614-.374Z" />
      </svg>
    </a>
  );
}
