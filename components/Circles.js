import Image from "next/image";

const Circles = () => {
  return <div className="w-[200px] xl:w-[300px] absolute -right-16 bottom-0 mix-blend-lighten animate-pulse duration-75 z-10 hidden sm:block">
    <Image
      src="/circles.png"
      alt=""
      width={260}
      height={200}
      className="w-full h-full"
    />

  </div>;
};

export default Circles;
