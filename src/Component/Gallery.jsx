import React from 'react';
import Gridgallery from './Gridgallery';

const Gallery = () => {
  const images = [
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320465/pexels-farhad-irani-17893793_os9q1z.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320463/pexels-valentin-angel-fernandez-17932141_p0gmqp.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320260/pexels-hicret-16953646_dycu7f.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320246/pexels-ilia-bronskiy-20888058_mrbxx4.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320207/pexels-line-knipst-20699318_jywkmg.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713321323/pexels-feyza-da%C5%9Ftan-11849914_ctmxju.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320183/pexels-photo-21345810_swtroy.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320160/pexels-vlado-paunovic-20584635_umozxv.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713320145/pexels-hissetmehurriyeti-11697260_bhrlto.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713321124/pexels-micheile-oliviestrauss-11572909_gs3dkv.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713321124/pexels-micheile-oliviestrauss-11572909_gs3dkv.jpg',
    'https://res.cloudinary.com/dyjo2mvqb/image/upload/v1713321049/pexels-thecactusena-_-19013594_tx8fjl.jpg',
  ];

  return <Gridgallery images={images} />;
};

export default Gallery;
