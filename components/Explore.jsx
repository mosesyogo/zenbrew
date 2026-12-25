import Image from "next/image";

const items = [
  {
    icon: "coffee-1",
    title: "Rich Espresso Blends",
    text: "Indulge in the deep, robust flavors of our expertly crafted espresso blends. Perfect for a quick pick-me-up or a leisurely afternoon treat.",
  },
  {
    icon: "coffee-2",
    title: "Classic Drip Coffee",
    text: "Enjoy the comforting taste of our classic drip coffee, brewed to perfection. A timeless choice for coffee enthusiasts who appreciate simplicity.",
  },
  {
    icon: "coffee-3",
    title: "Smooth Cold Brews",
    text: "Refresh yourself with our smooth and invigorating cold brew options. Ideal for those warm days when you need a cool, caffeinated boost.",
  },
  {
    icon: "coffee-4",
    title: "Flavorful Latte Varieties",
    text: "Experience the rich and creamy flavors of our diverse latte selections. From vanilla to caramel, we have a latte to suit every taste.",
  },
];

const Item = ({ icon, title, text, side }) => (
  <div className={`flex flex-col items-center text-center max-w-[400px] ${side}`}>
    <Image
      src={`/assets/explore/icons/${icon}.svg`}
      width={56}
      height={56}
      alt=""
      className="mb-6"
    />

    <h3 className="text-3xl xl:text-4xl font-bold mb-4">{title}</h3>

    <p>{text}</p>
  </div>
);

const Explore = () => {
  const left = "lg:items-end lg:text-right";
  const right = "lg:items-start lg:text-left";

  return (
    <section className="py-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-12 xl:gap-20">
        {/* Left Items */}
        <div className="flex flex-col items-center lg:items-end gap-12">
          <Item {...items[0]} side={left} />
          <Item {...items[1]} side={left} />
        </div>

        {/* Center Image */}
        <div className="hidden lg:block relative w-[266px] h-[480px] xl:w-[322px] xl:h-[580px]">
          <Image
            src="/assets/explore/cup.png"
            fill
            alt=""
            className="object-contain"
            sizes="322px"
            data-scroll
            data-scroll-speed="0.2"
          />
        </div>

        {/* Right Items */}
        <div className="flex flex-col items-center lg:items-start gap-12">
          <Item {...items[2]} side={right} />
          <Item {...items[3]} side={right} />
        </div>
      </div>
    </section>
  );
};

export default Explore;