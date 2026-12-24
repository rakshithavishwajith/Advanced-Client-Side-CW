interface statCardProperties {
    label : string ;
    value : number ;
}

function statCard ({label, value } : statCardProperties){
    return (
        <article className="stat-card">
            <h2> {label} </h2>
            <p>{value}</p>
        </article>
    );
}
export default statCard;