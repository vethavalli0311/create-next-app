import Button from 'components/Button'
import Card from 'components/Card'
export default function Home(){
    return (
        <div>
            <h1>Home</h1>
            <Card title="Welcome" description="This is a card component"></Card>
            <Button onClick={()=>alert('clicked')}>Clickme</Button>
        </div>
    );
}