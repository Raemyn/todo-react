import styles from './Field.module.scss'

const Field = (props) => {
    const {

        className = '',
        id = null,
        label,
        type = 'text',
        onInput,
        value,
        error
    } = props


    return (
        <div className={`${styles.field} ${className}`} >
            <label
                className={`${styles.label}`}
                htmlFor={id}
            >
                {label}
            </label>
            <input
                className={`${styles.input} ${error ? styles.isInvalid : ''}`}
                id={id}
                placeholder=" "
                autoComplete="off"
                type={type}
                value={value}
                onInput={onInput}
            />
            {error && <span className={`${styles.error}`} title={error} >{error}</span>}
        </div>
    )
}
export default Field