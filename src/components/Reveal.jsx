import { motion } from 'framer-motion'

// Heading whose words rise out of a mask when scrolled into view.
export function RevealHeading({ text, as: Tag = 'h2', className = '', id }) {
  return (
    <Tag className={`reveal ${className}`} id={id} aria-label={text}>
      <motion.span aria-hidden="true" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.6 }} transition={{ staggerChildren: 0.06 }}>
        {text.split(' ').map((word, i) => (
          <span key={i}>
            <span className="mask">
              <motion.span className="word" variants={{ hide: { y: '110%' }, show: { y: 0 } }} transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}>{word}</motion.span>
            </span>{' '}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

export function Rise({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay, ease: [0.2, 0.7, 0.2, 1] }}>
      {children}
    </Tag>
  )
}
