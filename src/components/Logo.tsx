type LogoProps = {
  className?: string
  title?: string
  /** Colour class for the L mark (bar + corner), the same mark as the favicon. */
  markClassName?: string
}

/**
 * LENK wordmark. The L mark is in the accent colour (chartreuse on ink by default,
 * pass `text-moss` on paper); the letters follow `currentColor`.
 */
export default function Logo({ className, title = 'LENK', markClassName = 'text-signal' }: LogoProps) {
  return (
    <svg
      viewBox='0 0 135 25'
      fill='currentColor'
      xmlns='http://www.w3.org/2000/svg'
      role='img'
      aria-label={title}
      className={className}
    >
      <g className={markClassName} fill='currentColor'>
        <path d='M7.03145 0H0V24.1703H7.03145V0Z' />
        <path d='M18.8776 16.1401V24.1528H10.8944' />
      </g>
      <path d='M54.3675 5.36902H42.2893V9.37929H53.9555V14.6629H42.2893V18.8013H54.3675V24.0849H36.0722V0.0854034H54.3675V5.36902Z' />
      <path d='M71.5622 24.0849V0.0873489H77.7793L89.2617 14.76V0.0873489H95.4459V24.0849H89.2617L77.7793 9.41229V24.0849H71.5622Z' />
      <path d='M118.856 9.98491L126.437 0.0873489H134.112L124.628 11.4504L135 24.0849H126.943L118.856 13.6768V24.0849H112.639V0.0873489H118.856V9.98491Z' />
    </svg>
  )
}
