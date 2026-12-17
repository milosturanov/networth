"use client";

type Params = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onClick: () => void;
  isOpen: boolean;
};

export default function DeletePopUp({ setOpen, onClick, isOpen }: Params) {
  if (!isOpen) return null;
  return (
    <div
      className="absolute top-0 bottom-0 left-0 right-0 flex items-center justify-center px-5 backdrop-blur-[10px]"
      onClick={() => setOpen(false)}
    >
      <div
        className="flex flex-col bg-secondary p-4 rounded-[16px] gap-9"
        onClick={
          (e) => e.stopPropagation() /* Zaustavlja popup od zatvaranja */
        }
      >
        <div className="flex flex-col gap-3">
          <h1 className="text-xl font-semibold text-accent2">
            Delete <span className="text-destructive">BANK ACCOUNT</span>{" "}
            Account?
          </h1>
          <p className="text-sm text-accent2 font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras
            hendrerit, nunc at aliquet blandit, enim mi pretium nisi, sit amet
            eleifend sapien felis sed erat.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            className="bg-[#3B3636] text-accent2 font-semibold  text-sm px-3 py-2 rounded-[8px]"
            onClick={() => {
              setOpen(false);
            }}
          >
            CANCEL
          </button>
          <button
            className="bg-destructive text-accent2 font-semibold text-sm px-3 py-2 rounded-[8px]"
            onClick={onClick}
          >
            CONFIRM
          </button>
        </div>
      </div>
    </div>
  );
}
