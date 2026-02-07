const Button = (props) => {
    const {
        className = '',
        type = 'button',
        children,
        isDisabled


    } = props

    return (
        <button
            className={`button ${className}`}
            type={type}
            disabled={isDisabled}
        >
            {children}
        </button>
    )
}
export default Button