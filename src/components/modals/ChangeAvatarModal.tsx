// ChangeAvatarModal.tsx
import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { toast } from "react-toastify";
import styles from "./Modals.module.css";
import { uploadAvatar } from "@/services/authService";
import { useProfile } from "@/hooks/useProfile";
import getCroppedImg from "@/utils/cropImage";

interface Props {
  onClose: () => void;
}

const ChangeAvatarModal: React.FC<Props> = ({ onClose }) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [loading, setLoading] = useState(false);
  const { mutateProfile } = useProfile();

  type Area = { x: number; y: number; width: number; height: number };

  const onCropComplete = useCallback((_: Area, croppedArea: Area) => {
    setCroppedAreaPixels(croppedArea);
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    setLoading(true);
    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      const formData = new FormData();
      formData.append("image", croppedBlob);
      await uploadAvatar(formData);
      await mutateProfile();
      toast.success("Аватар обновлён");
      onClose();
    } catch (err) {
      toast.error("Ошибка при обновлении аватара");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalBox}>
        <h2 className={styles.modalTitle}>Изменить аватар</h2>

        {!imageSrc ? (
          <input type="file" accept="image/*" onChange={handleFileChange} />
        ) : (
          <div style={{ position: "relative", width: "100%", height: 300 }}>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
        )}

        <div className={styles.modalButtons}>
          <button className={styles.modalCancel} onClick={onClose}>
            Отмена
          </button>
          <button
            className={styles.modalConfirm}
            onClick={handleUpload}
            disabled={loading || !imageSrc || !croppedAreaPixels}
          >
            Загрузить
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChangeAvatarModal;