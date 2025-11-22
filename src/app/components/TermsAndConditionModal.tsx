type TermsAndConditionModalProps = {
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function TermsAndConditionModal({ setIsModalOpen }: TermsAndConditionModalProps) {
  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-auto'>
      {/* Modal box */}
      <div className='bg-white p-8 rounded-2xl shadow-xl w-3/4 max-w-3xl max-h-[80vh] relative overflow-y-auto'>
        {/* Close button */}
        <button
          className='absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl cursor-pointer'
          onClick={() => setIsModalOpen(false)}
        >
          ✕
        </button>

        {/* Title */}
        <h2 className='text-2xl font-bold mb-6'>Terms & Conditions</h2>

        {/* Content */}
        <p className='text-gray-700 text-lg mb-4'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent non felis euismod,
          dictum quam vel, pulvinar erat. Etiam vitae diam sit amet augue placerat consectetur.
          Morbi imperdiet turpis vel mi suscipit, at condimentum justo placerat.
        </p>

        {/* Points */}
        <ul className='list-disc pl-6 space-y-2 text-gray-700 text-lg'>
          <li>Point 1: User must agree to all terms before subscribing.</li>
          <li>Point 2: Email information will be used according to privacy policy.</li>
          <li>Point 3: Subscription can be cancelled at any time.</li>
          <li>Point 4: Additional terms can be added here to increase scroll content.</li>
          <li>Point 5: This is just sample content to demonstrate scrollable modal.</li>
          <li>Point 6: You can add as many points as needed.</li>
          <li>Point 7: Scroll will appear automatically if content exceeds modal height.</li>
        </ul>
      </div>
    </div>
  )
}
