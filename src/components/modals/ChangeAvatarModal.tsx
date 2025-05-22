// ChangeAvatarModal.tsx
import React, { useState } from "react";
import { uploadAvatar } from "@/services/authService";
import { toast } from "react-toastify";

interface Props {
  onClose: () => void;
}

const ChangeAvatarModal: React.FC<Props> = ({ onClose }) => {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadAvatar(formData);
      toast.success("Аватар обновлён");
      onClose();
    } catch (e) {
        toast.error("Не удалось загрузить аватар");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Изменить аватар</h2>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mb-4"
        />
        <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Отмена
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
            disabled={loading || !file}
          >
            Загрузить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeAvatarModal;

