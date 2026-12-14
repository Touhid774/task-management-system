import React from "react";
import Modal from "./Modal";
const DeleteModal = ({ setDeleting, deleting, handleDelete }) => {
  return (
    <Modal title="Delete task?" onClose={() => setDeleting(null)}>
      <p className="text-[15px] text-slate-700">
        "{deleting.title}" will be permanently removed. This can't be undone.
      </p>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => setDeleting(null)}
          className="h-11 cursor-pointer rounded-lg border border-slate-400 px-5 font-medium text-slate-800 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => handleDelete(deleting.id)}
          className="h-11 cursor-pointer rounded-lg bg-red-700 px-5 font-semibold text-white hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
        >
          Delete
        </button>
      </div>
    </Modal>
  );
};

export default DeleteModal;
