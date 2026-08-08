'use client';
import { useCallback, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrackRecord from '@/components/TrackRecord';
import Partnerships from '@/components/Partnerships';
import AccredianEdge from '@/components/AccredianEdge';
import DomainExpertise from '@/components/DomainExpertise';
import CourseSegmentation from '@/components/CourseSegmentation';
import SkillEnhancement from '@/components/SkillEnhancement';
import CATFramework from '@/components/CATFramework';
import DeliverResults from '@/components/DeliverResults';
import FAQ from '@/components/FAQ';
import Testimonials from '@/components/Testimonials';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import EnquireModal from '@/components/EnquireModal';

export default function Home(){
  const [modal,setModal]=useState(false);
  const open=useCallback(()=>setModal(true),[]);
  const close=useCallback(()=>setModal(false),[]);
  return <>
    <Navbar onEnquire={open}/>
    <main>
      <Hero onEnquire={open}/>
      <TrackRecord/>
      <Partnerships/>
      <AccredianEdge/>
      <DomainExpertise/>
      <CourseSegmentation/>
      <SkillEnhancement/>
      <CATFramework/>
      <DeliverResults/>
      <FAQ/>
      <Testimonials/>
      <CTABanner onEnquire={open}/>
    </main>
    <Footer/>
    <EnquireModal open={modal} onClose={close}/>
  </>;
}
