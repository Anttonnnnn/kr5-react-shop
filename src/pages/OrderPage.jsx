
import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

function OrderPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');
  const [isDraftLoaded, setIsDraftLoaded] = useState(false);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(STORAGE_KEY);

      if (savedDraft) {
        const parsedDraft = JSON.parse(savedDraft);

        setFormData({
          ...initialFormData,
          ...parsedDraft
        });
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }

    setIsDraftLoaded(true);
  }, []);

  useEffect(() => {
    if (!isDraftLoaded) {
      return;
    }

    const hasData = Object.values(formData).some(
      (value) => value.trim() !== ''
    );

    if (hasData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [formData, isDraftLoaded]);

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));

    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      return;
    }

    console.table(formData);
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');
    localStorage.removeItem(STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleClearDraft() {
    setFormData(initialFormData);
    setIsSubmitted(false);
    setFormMessage('');
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <section className="order-section">
      <h2>Оформление заявки</h2>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          value={formData.name}
          error={isSubmitted ? errors.name : ''}
          onChange={handleFieldChange}
          placeholder="Введите ваше имя"
        />

        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted ? errors.email : ''}
          onChange={handleFieldChange}
          placeholder="Введите e-mail"
        />

        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted ? errors.phone : ''}
          onChange={handleFieldChange}
          placeholder="Введите номер телефона"
        />

        <FormField
          label="Комментарий"
          name="comment"
          value={formData.comment}
          error={isSubmitted ? errors.comment : ''}
          onChange={handleFieldChange}
          placeholder="Дополнительная информация"
          as="textarea"
        />

        <div className="order-form__actions">
          <button type="submit" className="order-form__submit">
            Отправить заявку
          </button>

          <button
            type="button"
            className="order-form__clear"
            onClick={handleClearDraft}
          >
            Очистить черновик
          </button>
        </div>

        {formMessage && (
          <p className="order-form__message">
            {formMessage}
          </p>
        )}
      </form>
    </section>
  );
}

export default OrderPage;
