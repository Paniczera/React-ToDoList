function Button(props) {
    return( 
        <button 
            onClick={props.onClick} 
            className="bg-slate-400 p-2 rounded-md text-white hover:bg-slate-500 transition-colors">
            {props.children}
        </button>
    )
}

export default Button;