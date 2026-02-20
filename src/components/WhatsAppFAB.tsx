import { MessageCircle } from 'lucide-react';

export default function WhatsAppFAB() {
    return (
        <a
            href="https://wa.me/919876543210?text=Hi,%20I%20need%20pest%20control%20service"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-lg shadow-emerald-900/20 transition-all hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50 flex items-center gap-2 group"
            aria-label="Chat with us on WhatsApp"
        >
            <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap font-bold pl-0 group-hover:pl-2">
                Chat Now
            </span>
        </a>
    );
}
