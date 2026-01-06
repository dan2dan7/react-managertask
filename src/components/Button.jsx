function Button(props) {
  return (
    <button
      {...props}
      className="cursor-pointer bg-slate-400 text-white p-2 rounded-md"
    >{props.children}
    </button>
  );
}

export default Button;
