import FlexCarousel from './FlexCarousel';


const Carsol = ({data=[]}) => {
  const galleryItems = data.map((item) => ({
    src: item.images[0], // Pehli high-res image
    alt: item.title,     // Image ke liye alt text
    title: item.title    // Card ya gallery ka title
  }));
  return (
  <div style={{ width: '100%', height: '560px', position: 'relative' }}>
    <FlexCarousel
      items={galleryItems}
      preset="liquid"
      intro="rise"
      cardHeight={0.5}
      gap={12}
      squeeze={0.2}
      focusOnClick
      captions
      fit="natural"
      radius={0}
      lensWidth={0.74}
      lensHeight={1.18}
      tilt={62}
      roundness={1}
      bend={0.34}
      reach={0.38}
      curl="twist"
      dispersion={0.45}
      liquid={0}
      followCursor={false}
      autoplay={false}
      interval={4}
      captureWheel
    />
    </div>
  )
}

export default Carsol;
