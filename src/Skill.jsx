import React from "react";
import Nav from "./Nav";

function Skill() {
  return (
    <>
      <Nav />
      <div className="h-screen w-auto bg-gray-900"><br />
            <h3 className="text-3xl text-center sm:text-4xl leading-normal font-extrabold tracking-tight text-white">
              Skill 
              <span className="text-fuchsia-700">&nbsp;Progress</span>
            </h3>
        <div className="grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
          <div className="w-auto h-72" data-aos="fade-right" data-aos-once="true">
            <div className="pl-5 pt-4">
                <p className="p-2 text-white font-medium capitalize">html</p>
                <div class="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900 ">
                <div
                    class="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
                    style={{ width: "45%" }}
                >
                    {}
                    45%
                </div>
                </div>
            </div>

            <div className="pl-5 pt-6">
                <p className="p-2 text-white font-medium capitalize">CSS</p>
                <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
                    <div
                    className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
                    style={{ width: "70%" }}
                    >
                    70%
                    </div>
                </div>
            </div>

            <div className="pl-5 pt-6">
                <p className="p-2 text-white font-medium capitalize">Tailwind CSS</p>
                <div className="w-full bg-fuchsia-700 rounded-full shadow-lg h-4 shadow-fuchsia-900">
                    <div
                    className="bg-fuchsia-500 text-xs font-medium text-white animate-pulse mb-2 text-center h-4 rounded-full"
                    style={{ width: "70.8%" }}
                    >
                    70.8%
                    </div>
                </div>
            </div>

            <div className="pl-5 pt-6">
                <p className="p-2 text-white font-medium capitalize">Bootstrap</p>
                <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
                    <div
                    className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
                    style={{ width: "70.8%" }}
                    >
                    70.8%
                    </div>
                </div>
            </div>

            <div className="pl-5 pt-6">
                <p className="p-2 text-white font-medium capitalize">JavaScript</p>
                <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
                    <div
                    className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
                    style={{ width: "70%" }}
                    >
                    70%
                    </div>
                </div>
            </div>

          </div>

          <div className="w-auto h-72" data-aos="fade-left" data-aos-once="true">
          <div className="pr-5 pt-4">
  <p className="p-2 text-white font-medium capitalize">React</p>
  <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
    <div
      className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
      style={{ width: "70%" }}
    >
      70%
    </div>
  </div>
</div>


<div className="pr-5 pt-6">
  <p className="p-2 text-white font-medium capitalize">PHP</p>
  <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
    <div
      className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
      style={{ width: "70%" }}
    >
      70%
    </div>
  </div>
</div>


<div className="pr-5 pt-6">
  <p className="p-2 text-white font-medium capitalize">Laravel</p>
  <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
    <div
      className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
      style={{ width: "70%" }}
    >
      70%
    </div>
  </div>
</div>


<div className="pr-5 pt-6">
  <p className="p-2 text-white font-medium capitalize">RESTful APIs</p>
  <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
    <div
      className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
      style={{ width: "70%" }}
    >
      70%
    </div>
  </div>
</div>


<div className="pr-5 pt-6">
  <p className="p-2 text-white font-medium capitalize">GitHub</p>
  <div className="w-full bg-fuchsia-700 rounded-full shadow-lg shadow-fuchsia-900">
    <div
      className="bg-fuchsia-500 text-xs font-medium text-white text-center p-0.5 leading-none rounded-full"
      style={{ width: "50%" }}
    >
      50%
    </div>
  </div>
</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Skill;
