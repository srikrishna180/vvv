import React from "react";

type Quote = {
    id: string;
    title: string;
    subtitle: string;
};

const MOCK_QUOTES: Quote[] = [
    { id: "1", title: "Simple request #1", subtitle: "Hi, I live in a swiper" },
    { id: "2", title: "Simple request #2", subtitle: "Swipe right for actions" },
];

function SwipeRow({ quote }: { quote: Quote }) {
    return (
        <div className="px-4 py-2">
            <div
                className="
          flex
          overflow-x-auto
          snap-x snap-mandatory
          scroll-smooth
          scrollbar-hide
          rounded-lg
          bg-slate-900
          border border-slate-700
        "
                style={{
                    containerType: "inline-size",
                    width: "100%",
                }}
            >
                {/* Middle content (default view) */}
                <div
                    className="snap-start"
                    style={{
                        width: "100cqw",
                        minWidth: "100%",
                        padding: "12px 16px",
                    }}
                >
                    <p className="text-sm font-semibold text-white">{quote.title}</p>
                    <p className="text-xs text-slate-300 mt-1">{quote.subtitle}</p>
                </div>

                {/* Right actions: 3 buttons, shown when swiped right */}
                <div
                    className="
            flex
            min-w-[240px]
            items-stretch
            snap-end
          "
                >
                    <button
                        type="button"
                        className="flex-1 flex items-center justify-center bg-blue-500 text-white text-xs font-semibold"
                    >
                        Action 1
                    </button>
                    <button
                        type="button"
                        className="flex-1 flex items-center justify-center bg-amber-500 text-white text-xs font-semibold"
                    >
                        Action 2
                    </button>
                    <button
                        type="button"
                        className="flex-1 flex items-center justify-center bg-red-500 text-white text-xs font-semibold"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function SwipeActionsDemoPage() {
    return (
        <div className="min-h-screen bg-[#05060b] text-white flex flex-col">
            <main className="flex-1 flex flex-col items-center pt-10">
                <div className="w-full max-w-md">
                    <h1 className="text-sm font-semibold mb-4 text-slate-100">
                        Swipe right for actions
                    </h1>

                    {MOCK_QUOTES.map((q) => (
                        <SwipeRow key={q.id} quote={q} />
                    ))}
                </div>
            </main>
        </div>
    );
}
