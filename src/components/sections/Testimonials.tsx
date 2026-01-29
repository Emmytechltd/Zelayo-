export function Testimonials() {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="p-6 border rounded-lg shadow-sm bg-card">
                            <p className="text-muted-foreground italic mb-4">"Zelayo Technologies transformed our security setup. Professional service and excellent support!"</p>
                            <h4 className="font-semibold">- Client {i}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
