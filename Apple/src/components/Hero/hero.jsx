import React from "react";
import "tailwindcss/tailwind.css";

const Hero = () => {
    return (
        <>
            <div className="">
                <div className=" h-[650px] w-[1350px] text-white flex flex-col items-center pt-2 pl-1">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline

                    >
                        <source src="public/image/bg-vid.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

                    <div className=" mt-[-700px] pl-3 pr-4 pt-5 text-[35px] font-bold w-[200px] h-[180px] text-white bg-blue-500 rounded-xl">
                        <h2 className="leading-none">Buy Mac or ipad<br /> for collage</h2>

                    </div>
                    <div className=" text-bold text-xl w-[250px] text-white bg-blue-500 text-center rounded-xl mt-2">
                        <p>with education saving</p>
                    </div><br />
                    <div className="relative pl-3 pr-4 pt-5 text-[35px] font-bold w-[200px] h-[205px] text-white bg-blue-500 rounded-xl">
                        <h2 className="leading-none">choose Airpods or an eligible accessory</h2>

                    </div>
                    <button className="relative bg-blue-500 border border-blue-500 rounded-full p-3 pl-4 pr-4 mt-10 hover:bg-tr">Shop</button>
                </div>

                {/* iPhone Section */}

                <div className="bg-gray-50 cursor-pointer pt-[100px]">

                    <div className="pt-8">
                        <h1 className="text-4xl font-bold text-center">iPhone</h1>
                        <p className="text-2xl text-center mb-6">Meet the iphone 16 family</p>
                        <div>
                            <a href="iphone.html"
                                className=" ml-[41%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                more</a>
                            <a href="iphone.html"
                                className="ml-[30px] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-transparent text-blue-500 text-[16px]">Shop
                                iphone</a>
                        </div>
                        <p className="text-center mt-10 text-xl">Built for Apple intelligence</p>

                        <a href="iphone.html">
                            <img src="public/image/iphone16.png" className="w-[500px] h-[300px] ml-[30%] mt-11" />
                        </a>
                    </div>
                </div>
                {/*mac book*/}

                <div className="bg-white cursor-pointer">

                    <div className="pt-8">
                        <h1 className="text-4xl font-bold text-center mb-3">MacBook Air</h1>
                        <p className="text-2xl text-center">Sky blue colour</p>
                        <p className="text-2xl text-center mb-6">Sky high performance with M4</p>
                        <div>
                            <a href="#"
                                className=" ml-[41%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                more</a>
                            <a href="#"
                                className="ml-[30px] border border-blue-500 rounded-full p-2 pl-5 pr-5 bg-transparent text-blue-500 text-[16px]">Buy</a>
                        </div>


                        <a href="">
                            <img src="public/image/macbook.png" className="w-[500px] h-[300px] ml-[30%] mt-11" />
                        </a>
                        <p className="text-center mt-3 mb-8 text-xl">Built for Apple intelligence</p>
                    </div>
                </div>
                {/*col image*/}
                {/*ipad*/}

                <div className="flex gap-2 ">
                    <div className="bg-black cursor-pointer w-[50%] text-white h-[550px] pt-8">

                        <div className="">
                            <h1 className="text-4xl font-bold text-center">iPad Pro</h1>
                            <p className="text-2xl text-center mb-6">Unbelievably thin Incredibly powerful</p>
                            <div>
                                <a href="#"
                                    className=" ml-[30%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                    more</a>
                                <a href="#"
                                    className="ml-[30px] border border-blue-500 rounded-full p-2 pl-5 pr-5 bg-transparent text-blue-500 text-[16px]">Buy</a>
                            </div>

                            <a href="">
                                <img src="public/image/ipad.png" className="w-[500px] h-[200px] mt-11 ml-14" />
                            </a>
                            <p className="text-center mt-10 text-xl">Built for Apple intelligence</p>

                        </div>
                    </div>

                    {/*watch*/}

                    <div className="bg-gray-50 cursor-pointer w-[50%] h-[550px] pt-8">

                        <div className="">
                            <h1 className="text-4xl font-bold text-center">WATCH</h1>
                            <p className="text-2xl text-center mb-3">SERIES 10</p>
                            <p className="text-2xl text-center mb-5">Thinstant classNameic</p>
                            <div>
                                <a href="#"
                                    className=" ml-[35%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                    more</a>
                                <a href="#"
                                    className="ml-[30px] border border-blue-500 rounded-full p-2 pl-5 pr-5 bg-transparent text-blue-500 text-[16px]">Buy</a>
                            </div>
                            <a href="">
                                <img src="public/image/watch.png" className="w-[300px] h-[250px] mt-8 ml-[25%]" />
                            </a>

                        </div>
                    </div>
                </div>
                {/*learn*/}
                <div className="flex gap-2 mt-2">

                    <div className="relative">
                        <a href="">
                            <img src="public/image/learn.jpg" className="w-[680px] h-[550px]" />
                        </a>
                        <a href="#"
                            className="absolute bottom-[10%] ml-[40%] border border-white rounded-full pl-[10px] pr-[10px] p-[5px] bg-white text-black">Learn
                            more</a>
                    </div>

                    {/*air pods*/}
                    <div className="bg-black cursor-pointer text-white w-[50%]">
                        <a href="">
                            <img src="public/image/airpods.png" className="relative w-[680px] h-[550px]" />
                        </a>

                        <div className=" absolute top-[454%] ml-[13%]">
                            <h1 className="text-4xl font-bold text-center">AirPods 4</h1>
                            <p className="text-2xl text-center">Iconic. Now supersonic</p>
                            <p className="text-2xl text-center">Available with Active Noise</p>
                            <p className="text-center text-2xl mb-6">Cancellation.</p>
                            <div className="ml-[40px]">
                                <a href="#"
                                    className="border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                    more</a>
                                <a href="#"
                                    className="ml-[30px] border border-blue-500 rounded-full p-2 pl-5 pr-5 bg-transparent text-blue-500 text-[16px]">Buy</a>
                            </div>


                        </div>
                    </div>
                </div>

                {/*mac*/}
                <div className="flex justify-end gap-2 mt-2">
                    <div className="bg-black w-[50%] text-white h-[550px] pt-8">

                        <div className="">
                            <h1 className="text-4xl font-bold text-center">MacBook Pro</h1>
                            <p className="text-2xl text-center mb-6">A work Of smart</p>

                            <div>
                                <a href="#"
                                    className=" ml-[35%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Learn
                                    more</a>
                                <a href="#"
                                    className="ml-[30px] border border-blue-500 rounded-full p-2 pl-5 pr-5 bg-transparent text-blue-500 text-[16px]">Buy</a>
                            </div>
                            <p className="text-center mt-8 text-xl">Built for Apple intelligence</p>

                            <a href="">
                                <img src="public/image/macbook.png" className="w-[500px] h-[300px] ml-[20%] mt-8" />
                            </a>
                        </div>
                    </div>

                    <div className="bg-gray-50 w-[50%] text-black h-[550px] pt-8">

                        <div className="">
                            <h1 className="text-4xl font-bold text-center">Trade In</h1>
                            <p className="text-2xl text-center mb-6">Upgrade and save.it's that easy</p>
                            <div>
                                <a href="#"
                                    className=" ml-[41%] border border-blue-500 rounded-full p-2 pl-3 pr-3 bg-blue-500 text-white text-[16px] ">Get your estimate</a>

                            </div>

                            <a href="">
                                <img src="public/image/trade.png" className="w-[500px] h-[300px] ml-[15%] mt-11 mb-1" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default Hero;
