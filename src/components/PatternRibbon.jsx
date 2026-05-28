export default function PatternRibbon() {
  return (
    <div className="grid grid-cols-12 gap-2">
      {Array.from({ length: 12 }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full ${
            index % 2 === 0 ? 'bg-gold-300/80' : 'bg-maroon-300/60'
          }`}
        />
      ))}
    </div>
  )
}
