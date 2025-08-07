import React from 'react';
import Card from '@mui/material/Card';
import Image from 'next/image';

export const imageLoader =({src})=>{
  return src;
}

export default function ImageCard({ className, imageClassName, src = '/images/dummy.png', width, height }) {
  const props = (width && height) ? { width, height } : { loader: imageLoader, layout: 'fill', objectFit: 'fill',  };
  return (
    <Card className={className} sx={{ display: 'flex', position: 'relative', width: '100%', height: '100%' }}>
      <Image
        className={imageClassName}
        src={src}
        {...props}
      />
    </Card>
  );
}
