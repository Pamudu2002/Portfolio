import Image from "next/image";

const Bulb = () => {
  return <div className="w-[200px] xl:w-[300px] absolute -right-20 -bottom-40 mix-blend-lighten animate-pulse duration-75 z-0 hidden sm:block -rotate-45">
    <Image
      src="/bulb.png"
      alt=""
      width={256}
      height={392}
      className="w-full h-full"
    />

  </div>;
};

export default Bulb;