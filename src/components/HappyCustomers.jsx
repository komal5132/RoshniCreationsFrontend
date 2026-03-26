import React from "react";
import decoration from "../assets/headUnderline.png";
import HappyCustomerOne from "../assets/HappyCustomerOne.png";
import HappyCustomerTwo from "../assets/HappyCustomerTwo.png";

const HappyCustomers = () => {
  return (
    <div className="flex flex-col items-center mt-16">
      <div className="flex flex-col items-center gap-3">

        <div className="w-42 lg:w-72 flex flex-col items-center ">
          <h2 className="text-xl lg:text-2xl">Featured Creations</h2>
          <img src={decoration} alt="Heading Underline decoration" />
        </div>

        <div className="flex flex-row gap-4">
         
          <div className="text-2xl font-bold bg-[#E91E63] p-2 rounded-2xl w-8 h-8 flex justify-center items-center text-amber-50">
            {"<"}
          </div>

          <div className="flex flex-row">
            <div className="flex flex-col gap-2">
              <div className="flex flex-row items-center gap-2">
                <img src={HappyCustomerOne} alt="Happy Customer Image" />
                <div>
                  <p className="font-semibold">Allen Solly</p>
                  <span>20 July 2026</span>
                </div>
              </div>
              <div>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book. It has survived not only five centuries, but
                  also the leap into electronic typesetting, remaining
                  essentially unchanged. It was popularised in the 1960s with
                  the release of Letraset sheets containing Lorem Ipsum
                  passages, and more recently with desktop publishing software
                  like Aldus PageMaker including versions of Lorem Ipsum.
                </p>
              </div>
            </div>
            <div>
              <div>
                <img src={HappyCustomerTwo} alt="Happy Customer Image" />
                <div>
                  <p>Allen Solly</p>
                  <span>20 July 2026</span>
                </div>
              </div>
              <div>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s, when an unknown
                  printer took a galley of type and scrambled it to make a type
                  specimen book. It has survived not only five centuries, but
                  also the leap into electronic typesetting, remaining
                  essentially unchanged. It was popularised in the 1960s with
                  the release of Letraset sheets containing Lorem Ipsum
                  passages, and more recently with desktop publishing software
                  like Aldus PageMaker including versions of Lorem Ipsum.
                </p>
              </div>
            </div>
          </div>

          <div className="text-2xl font-bold bg-[#E91E63] p-2 rounded-2xl w-8 h-8 flex justify-center items-center text-amber-50">
            {">"}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default HappyCustomers;
