import { Formik, Form, Field, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import toast from "react-hot-toast";
import "react-datepicker/dist/react-datepicker.css";
import * as Yup from "yup";
import css from "./OrderForm.module.css";

const OrderSchema = Yup.object().shape({
  name: Yup.string().min(3).max(50).required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  date: Yup.date().nullable().required("Required"),
  comment: Yup.string().max(500),
});

function DateField({ field, form, ...props }) {
  return (
    <DatePicker
      selected={field.value}
      onChange={(date) => form.setFieldValue(field.name, date)}
      onBlur={() => form.setFieldTouched(field.name, true)}
      dateFormat="dd.MM.yyyy"
      placeholderText="Booking date*"
      className={props.className}
      calendarClassName={props.calendarClassName}
      popperPlacement="bottom-start"
      minDate={new Date()}
      // readOnly
    />
  );
}

const OrderForm = () => {
  const initialValues = {
    name: "",
    email: "",
    date: null,
    comment: "",
  };

  const handleSubmit = async (values, actions) => {
    const toastId = toast.loading("Booking your camper...");
    try {
      // имитация запроса
      await new Promise((resolve) => setTimeout(resolve, 800));
      toast.success("Booking confirmed! 🚐✅", { id: toastId });
      console.log("Order Camper", values);
      actions.resetForm();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Try again.", { id: toastId });
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      onSubmit={handleSubmit}
      validationSchema={OrderSchema}
    >
      {({ isSubmitting }) => (
        <Form className={css.form}>
          <h3 className={css.form_title}>Book your campervan now</h3>
          <p className={css.form_text}>
            Stay connected! We are always ready to help you.
          </p>
          <ErrorMessage
            className={`${css.error_message} ${css.flicker_1}`}
            name="name"
            component="span"
          />
          <Field
            className={css.input_field}
            type="text"
            name="name"
            placeholder="name*"
          />
          <ErrorMessage
            className={`${css.error_message} ${css.flicker_1}`}
            name="email"
            component="span"
          />
          <Field
            className={css.input_field}
            type="email"
            name="email"
            placeholder="email*"
          />
          <ErrorMessage
            className={`${css.error_message} ${css.flicker_1}`}
            name="date"
            component="span"
          />
          <Field
            className={css.input_field}
            name="date"
            component={DateField}
            calendarClassName={css.calendar}
          />
          <ErrorMessage
            className={`${css.error_message} ${css.flicker_1}`}
            name="comment"
            component="span"
          />
          <Field
            className={css.textarea}
            as="textarea"
            name="comment"
            placeholder="Comment"
            rows="4"
          />
          <button
            className={css.form_button}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default OrderForm;
