import { motion } from 'framer-motion';
export default function GenericPage({title,desc='Coming soon in production-ready module.'}){return <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className='max-w-7xl mx-auto p-8'><h1 className='text-4xl font-bold mb-3'>{title}</h1><p className='text-slate-300'>{desc}</p></motion.div>}
