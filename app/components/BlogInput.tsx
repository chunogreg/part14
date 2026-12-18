interface BlogInputProps {
  type: string;
  name: string;
  label: string;
  required: boolean;
}

const BlogInput = ({ type, name, label, required }: BlogInputProps) => {
  return (
    <div className="flex items-center gap-4">
      <label htmlFor={name} className="flex items-center gap-3 mb-4 ">
        <span className="w-12 shrink-0 "> {label}</span>
      </label>{" "}
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        className=" border rounded font-bold px-4 py-1 w-full mb-4 "
      />
    </div>
  );
};

export default BlogInput;
