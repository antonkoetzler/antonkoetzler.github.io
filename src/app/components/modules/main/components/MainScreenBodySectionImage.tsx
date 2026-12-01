function MainScreenBodySectionImage({
  src,
  alt,
  size = 45,
  rounded = false,
}: {
  src: string;
  alt: string;
  size?: number;
  rounded?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      title={alt}
      width={size}
      height={size}
      className={`object-contain${rounded ? ' rounded-[20%]' : ''}`}
    />
  );
}

export default MainScreenBodySectionImage;
