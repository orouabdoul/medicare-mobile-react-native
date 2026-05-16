import React, { createContext, useCallback, useContext, useState } from 'react';
import { AlertButton, AlertType, CustomAlert } from '../components/CustomAlert';

interface AlertOptions {
  type?: AlertType;
  title: string;
  message?: string;
  buttons?: AlertButton[];
  icon?: string;
  autoClose?: number;
}

interface AlertContextType {
  showAlert: (options: AlertOptions) => void;
  hideAlert: () => void;
  showSuccess: (title: string, message?: string, autoClose?: number) => void;
  showError: (title: string, message?: string) => void;
  showWarning: (title: string, message?: string) => void;
  showInfo: (title: string, message?: string) => void;
  showConfirm: (
    title: string,
    message: string,
    onConfirm: () => void,
    onCancel?: () => void
  ) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [alertConfig, setAlertConfig] = useState<AlertOptions | null>(null);
  const [visible, setVisible] = useState(false);

  const showAlert = useCallback((options: AlertOptions) => {
    setAlertConfig(options);
    setVisible(true);
  }, []);

  const hideAlert = useCallback(() => {
    setVisible(false);
    // Attendre la fin de l'animation avant de nettoyer
    setTimeout(() => {
      setAlertConfig(null);
    }, 200);
  }, []);

  const showSuccess = useCallback(
    (title: string, message?: string, autoClose?: number) => {
      showAlert({
        type: 'success',
        title,
        message,
        autoClose: autoClose || 2000,
        buttons: [{ text: 'OK', style: 'default' }],
      });
    },
    [showAlert]
  );

  const showError = useCallback(
    (title: string, message?: string) => {
      showAlert({
        type: 'error',
        title,
        message,
        buttons: [{ text: 'OK', style: 'default' }],
      });
    },
    [showAlert]
  );

  const showWarning = useCallback(
    (title: string, message?: string) => {
      showAlert({
        type: 'warning',
        title,
        message,
        buttons: [{ text: 'OK', style: 'default' }],
      });
    },
    [showAlert]
  );

  const showInfo = useCallback(
    (title: string, message?: string) => {
      showAlert({
        type: 'info',
        title,
        message,
        buttons: [{ text: 'OK', style: 'default' }],
      });
    },
    [showAlert]
  );

  const showConfirm = useCallback(
    (
      title: string,
      message: string,
      onConfirm: () => void,
      onCancel?: () => void
    ) => {
      showAlert({
        type: 'confirm',
        title,
        message,
        buttons: [
          {
            text: 'Annuler',
            style: 'cancel',
            onPress: onCancel,
          },
          {
            text: 'Confirmer',
            style: 'default',
            onPress: onConfirm,
          },
        ],
      });
    },
    [showAlert]
  );

  return (
    <AlertContext.Provider
      value={{
        showAlert,
        hideAlert,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        showConfirm,
      }}
    >
      {children}
      {alertConfig && (
        <CustomAlert
          visible={visible}
          type={alertConfig.type}
          title={alertConfig.title}
          message={alertConfig.message}
          buttons={alertConfig.buttons}
          icon={alertConfig.icon}
          autoClose={alertConfig.autoClose}
          onClose={hideAlert}
        />
      )}
    </AlertContext.Provider>
  );
};

/**
 * Hook pour utiliser les alertes personnalisées
 * 
 * @example
 * const alert = useAlert();
 * 
 * // Alerte de succès avec auto-close
 * alert.showSuccess('Succès', 'Opération réussie');
 * 
 * // Alerte d'erreur
 * alert.showError('Erreur', 'Une erreur est survenue');
 * 
 * // Alerte de confirmation
 * alert.showConfirm(
 *   'Confirmation',
 *   'Êtes-vous sûr ?',
 *   () => console.log('Confirmé'),
 *   () => console.log('Annulé')
 * );
 */
export const useAlert = (): AlertContextType => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within an AlertProvider');
  }
  return context;
};
