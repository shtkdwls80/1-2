import { useState } from "react";
import Input from "./Input.jsx";
import TextArea from "./TextArea.jsx";
import Button from "./Button.jsx";
import Notice from "./Notice.jsx";
import RatingStars from "./RatingStars.jsx";

const EMPTY = { title: "", author: "", rating: 3, content: "" };

function validate(v) {
  const errors = {};
  if (!v.title.trim()) errors.title = "제목을 입력하세요.";
  if (!v.author.trim()) errors.author = "저자를 입력하세요.";
  if (!v.content.trim()) errors.content = "감상을 입력하세요.";
  else if (v.content.trim().length < 10) errors.content = "감상은 10자 이상 적어 주세요.";
  return errors;
}

// 등록/수정 공용 폼. initialValues가 있으면 수정, 없으면 등록.
export default function BookForm({ initialValues = EMPTY, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);   // 폼 입력 상태 (controlled)
  const [errors, setErrors] = useState({});              // 검증 에러
  const [submitting, setSubmitting] = useState(false);   // 제출 중
  const [submitError, setSubmitError] = useState("");    // 요청 실패 메시지

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: name === "rating" ? Number(value) : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // 검증 실패 시 제출 안 함

    setSubmitting(true);
    setSubmitError("");
    try {
      await onSubmit({
        title: values.title.trim(),
        author: values.author.trim(),
        rating: values.rating,
        content: values.content.trim(),
      });
    } catch (err) {
      setSubmitError(`저장에 실패했습니다. (${err.message})`);
      setSubmitting(false);
    }
    // 성공하면 페이지가 이동하므로 setSubmitting(false)는 하지 않는다.
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Notice type="error" message={submitError} />
      <Input id="title" name="title" label="제목" value={values.title} onChange={handleChange} error={errors.title} />
      <Input id="author" name="author" label="저자" value={values.author} onChange={handleChange} error={errors.author} />
      <div className="field">
        <label htmlFor="rating">별점</label>
        <select id="rating" name="rating" value={values.rating} onChange={handleChange}>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>{n}점</option>
          ))}
        </select>
      </div>
      <TextArea id="content" name="content" label="감상" value={values.content} onChange={handleChange} error={errors.content} />

      {/* 입력값이 바뀌면 바로 미리보기가 바뀐다 (state → render) */}
      <div className="preview">
        <strong>미리보기</strong>
        <p>{values.title || "제목"} · {values.author || "저자"}</p>
        <RatingStars value={values.rating} />
      </div>

      <Button type="submit" loading={submitting}>{submitLabel}</Button>
    </form>
  );
}
