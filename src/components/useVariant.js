
import { useInView } from 'framer-motion';

import React from 'react'
  const pvariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.5 } },
  };

  const containervariant = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.7 } },
  };
  const itemvariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };
  const spanvariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };
export default function useVariant() {
  console.log('variantHOOK')
      const ref = React.useRef(null);
  const inview = useInView(ref, { once: true, amount: 0.5 });
  return {ref,inview,spanvariant,itemvariants,containervariant,pvariant}
}

