export default function Button({children,onClick}){
    return(
        <Button onClick={onClick} style={{padding:'10px 20px',background:'blue',color:'white'}}>
            {children}
        </Button>
    );
}