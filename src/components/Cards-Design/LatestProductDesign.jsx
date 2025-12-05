import React, { useState } from "react";

const LatestProductDesign = ({
  image,
  name,
  subTitle,
  live,
  client,
  server,
  bio,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center">
      {/* CARD */}
      <div className="relative w-96 h-[320px] rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all duration-300">
        {/* IMAGE */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top rounded-3xl"
        />

        {/* HOVER OVERLAY */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center px-4">
          <h2 className="text-2xl font-bold text-white mb-2">{name}</h2>
          <p className="text-gray-300 mb-4">
            <strong>Type:</strong> {subTitle}
          </p>

          <div className="flex gap-4">
            <a href={live} className="live-link" target="_blank">
              <span className="font text-[0.9rem] sm:text-[1rem]">Live</span>
              <div className="liquid"></div>
            </a>
            <button
              onClick={() => setOpen(true)}
              className="px-4 py-2 bg-purple-600 text-white rounded-md font-semibold hover:bg-purple-700 transition-colors shadow-md"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <dialog
          open
          className="modal fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <div className="modal-box relative bg-[#0b1220] text-white p-6 rounded-2xl shadow-2xl w-11/12 md:w-2/3 lg:w-1/2 animate-fadeIn">
            <h3 className="text-2xl font-bold mb-4">{name} – Details</h3>

            <div className="space-y-3 text-gray-300 text-[0.95rem]">
              <p>
                <strong>Description:</strong> {bio}
              </p>

              <p>
                <strong>Client Repo:</strong>{" "}
                <a
                  href={client}
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  {client}
                </a>
              </p>

              <p>
                <strong>Server Repo:</strong>{" "}
                <a
                  href={server}
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  {server}
                </a>
              </p>
            </div>

            {/* MODAL CLOSE BUTTON */}
            <div className="modal-action mt-6">
              <button
                onClick={() => setOpen(false)}
                className="px-5 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 font-semibold transition-all shadow-md"
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default LatestProductDesign;
