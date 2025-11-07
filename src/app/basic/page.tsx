'use client'
import { useRef } from 'react'
export default function ScrollDemo() {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  // এখানে তুমি useRef declare করবে
  // const scrollRef = useRef<HTMLDivElement | null>(null)

  // demo data

  function handleScrollToBottom() {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }

    // explanation
    // 1️⃣ scrollRef.current

    //হ্যাঁ, এটা ঠিকই তোমার div element কে reference করে।

    //React এর useRef দিয়ে আমরা DOM element এর সাথে direct access পাই → তাই scrollRef.current সব DOM properties জানে, যেমন scrollTop, scrollHeight, clientHeight ইত্যাদি।

    // 2️⃣ scrollTop
    // scrollRef.current.scrollTop

    //   এটা হলো div এর vertical scroll position।

    // মানে: scrollbar কতদূর উপরে/নীচে আছে।

    // 0 → scrollbar div এর top এ।

    // বেশি মান → scrollbar নিচের দিকে গেছে।

    // 3️⃣ scrollHeight

    // scrollRef.current.scrollHeight

    // এটা হলো div এর total scrollable height, অর্থাৎ div এর content সম্পূর্ণ height।

    // clientHeight হলো visible height (যা div দেখাচ্ছে), scrollHeight হলো পুরো content height।

    // 4️⃣ scrollTop = scrollHeight

    // scrollRef.current.scrollTop = scrollRef.current.scrollHeight

    //     এর মানে: scrollbar content এর শেষে নিয়ে যাওয়া।

    // Div automatically scroll হবে নিচের দিকে → user নিজে scroll না করলেও।

    //     ✅ Summary (তোমার explanation refine)

    // scrollRef.current → div element reference

    // scrollTop → scrollbar current vertical position (0 = top)

    // scrollHeight → div content total height

    // scrollTop = scrollHeight → scrollbar bottom এ নিয়ে যাওয়া
  }
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`)

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4'>
      <h2 className='text-2xl font-bold mb-4'>🖱️ Scroll Demo</h2>

      {/* Scrollable div */}
      <div
        className='w-80 h-64 border border-gray-400 rounded-lg overflow-y-scroll mb-4 bg-white p-2'
        ref={scrollRef} // attach your ref here
      >
        {items.map((item, index) => (
          <div key={index} className='p-2 border-b border-gray-200 text-gray-800'>
            {item}
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        className='px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold'
        onClick={handleScrollToBottom} // attach your function here
      >
        Scroll to Bottom
      </button>
    </div>
  )
}
