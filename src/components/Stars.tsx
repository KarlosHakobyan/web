
const createRandomGenerator = (seed: number) => {
  let value = seed

  return () => {
    value += 0x6D2B79F5

    let result = value
    result = Math.imul(result ^ (result >>> 15), result | 1)
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61)

    return ((result ^ (result >>> 14)) >>> 0) / 4294967296
  }
}

const random = createRandomGenerator(12345)

const stars = Array.from({ length: 80 }, (_, index) => ({
  id: index,
  left: random() * 100,
  top: random() * 100,
  animationDelay: random() * 4,
}))

const Stars = () => {
  return (
    <div className="stars">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.animationDelay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default Stars
