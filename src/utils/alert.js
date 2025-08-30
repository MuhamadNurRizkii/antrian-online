import toast from "react-hot-toast";
import Swal from "sweetalert2";

export const toastSuccess = (message) => {
  toast.success(message, {
    duration: 1500,
  });
};

export const toastError = (message) => {
  toast.error(message, {
    duration: 1500,
  });
};

export const alertConfirm = async () => {
  return Swal.fire({
    title: "Are you sure?",
    text: "Kamu ingin menhapus ini?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  });
};
