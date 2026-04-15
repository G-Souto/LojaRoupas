import Image from "next/image";


export default function Home() {
  return (
    <>
      <main className="min-h-screen flex flex-col items-center justify-center ">
        <div className="flex justify-center items-center flex-col gap-12">

          <h1 className="font-bold text-6xl">BERSHKA</h1>
          <div className=" w-full flex justify-center items-center ">

            <div className="overflow-hidden relative w-3/12 group">
              <Image
                src="https://static.bershka.net/assets/public/1088/cd55/0947469e932e/83f23e093856/D_index_woman/D_index_woman.jpg?w=563&ts=20260414113902"
                alt="Banner"
                width={700}
                height={700}
                className="transition-transform duration-500 group-hover:scale-105"
                priority
              />

              <div className="absolute inset-0 flex justify-end flex-col items-center bg-gradient-to-t from-black/60 to-transparent pb-14">
                <p className="text-white">GO TO FASHION</p>
                <h2 className="text-white text-5xl font-bold">WOMEN</h2>
              </div>
            </div>
            <div className="overflow-hidden relative flex w-3/12 group">
              <Image
                src="https://static.bershka.net/assets/public/d6e4/2c6c/0f914e509277/a53acd4ba124/D_index_man/D_index_man.jpg?w=563&ts=20260414113902"
                alt="Banner"
                width={700}
                height={700}
                className="transition-transform duration-500 group-hover:scale-105"
                priority
              />

              <div className="absolute inset-0 flex justify-end flex-col items-center bg-gradient-to-t from-black/60 to-transparent pb-14">
                <p className="text-white">GO TO FASHION</p>
                <h2 className="text-white text-5xl font-bold">WOMEN</h2>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
