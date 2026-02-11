import React from "react";

export function Letter() {
    return (
        <div className="max-w-2xl mx-auto p-12 md:p-16 bg-white/40 shadow-xl backdrop-blur-sm rounded-sm border border-stone-300 relative">
            {/* Wax Seal */}
            <div className="absolute top-8 right-8 md:-right-4 md:top-12 w-20 h-20 bg-red-900 rounded-[45%_55%_40%_60%/60%_45%_55%_40%] shadow-[2px_4px_6px_rgba(0,0,0,0.3),inset_2px_-2px_6px_rgba(0,0,0,0.3)] flex items-center justify-center ring-4 ring-red-950/20 transform rotate-12 z-10">
                <div className="w-16 h-16 border-2 border-dashed border-red-950/40 rounded-full flex items-center justify-center">
                    <span className="text-red-950/70 font-im-fell font-bold text-xl tracking-widest drop-shadow-sm">PSJ</span>
                </div>
            </div>

            <div className="space-y-8 text-stone-900 font-pinyon text-2xl md:text-3xl leading-relaxed">
                <header className="mb-10 text-center space-y-4">
                    <h1 className="font-im-fell text-4xl md:text-5xl font-bold tracking-wide border-b-2 border-stone-800 pb-4 inline-block">
                        To the Most Esteemed and Venerable <br /> Mrs. Pallavi Singh Jouhal,
                    </h1>
                    <h2 className="font-im-fell text-xl md:text-2xl mt-4 italic text-stone-700">
                        On This, the Thirty-First Anniversary of Your Most Auspicious Nativity
                    </h2>
                </header>

                <section className="space-y-6">
                    <p>
                        It is with the utmost solemnity and reverence that I take quill in hand upon this
                        momentous occasion to extend unto you the warmest felicitations on the completion of your
                        thirty-first solar revolution about our celestial orb. Let it be known throughout the
                        land that on this day, we gather in spirit to commemorate the anniversary of that
                        blessed event wherein you first drew breath and commenced your distinguished tenure upon
                        this terrestrial sphere.
                    </p>

                    <p>
                        Having now achieved the venerable age of thirty-one years, you stand at the very
                        threshold of what the ancients deemed "true maturity"—that peculiar epoch wherein one
                        discovers that the act of rising from a seated position upon the floor now requires
                        strategic planning and, occasionally, external assistance. It is a profound stage of
                        human development, marked by the wisdom to know that all social engagements scheduled
                        past nine o'clock in the evening are, in truth, acts of hostility against one's person.
                    </p>

                    <p>
                        Yet let it be hereby proclaimed and entered into the permanent record that despite the
                        passage of these many years, you remain what the modern vernacular describes as "a
                        baddie of the highest order." Indeed, it must be noted with great formality that Time
                        itself appears to have entered into a treaty of non-aggression with your countenance,
                        permitting you to retain all the aesthetic advantages of youth whilst simultaneously
                        acquiring the superior judgment that accompanies maturity. This dual achievement—looking
                        exceptionally fine whilst also possessing the good sense to no longer tolerate
                        nonsense—is a diplomatic triumph of the first magnitude.
                    </p>

                    <p>
                        I am given to understand that you have begun to observe certain physiological phenomena
                        heretofore unknown to your experience: the mysterious appearance of fatigue following
                        activities that once brought only invigoration, and the discovery that one's joints now
                        provide meteorological forecasts with alarming accuracy. These are not afflictions, dear
                        cousin, but rather badges of honor, signifying your elevation to the ranks of the
                        Distinguished Elders—a categorization which, I hasten to add, begins promptly at age
                        thirty. That you maintain your status as aforementioned "baddie" whilst navigating these
                        developments speaks to a fortitude of character that would inspire the composition of
                        epic verse, were there poets among us worthy of the task.
                    </p>

                    <p>
                        Let us raise our vessels high in celebration of your accumulated decades! May your
                        thirty-second year be filled with good health, abundant joy, continued excellence in the
                        baddie arts, and an adequate supply of whatever ointments and liniments the apothecary
                        recommends for the preservation of one's increasingly cantankerous corporeal frame.
                    </p>
                </section>

                <footer className="mt-16 pt-8 border-t border-stone-400/50 flex flex-col items-end text-right">
                    <p className="mb-4">I remain, as ever, your most devoted and affectionate relation,</p>
                    <div className="font-pinyon text-4xl md:text-5xl text-stone-800 my-4 transform -rotate-2">
                        Srishti Sahi
                    </div>
                    <p className="font-im-fell text-lg text-stone-600 italic mt-4">
                        This 11th of February, in the Year of Our Lord Two Thousand and Twenty-Six
                    </p>
                </footer>

                <div className="mt-12 text-center font-im-fell italic text-stone-600 text-lg border-t-2 border-double border-stone-300 pt-6">
                    <span className="font-bold">Post Scriptum:</span> I trust you shall enjoy your cake.
                </div>
            </div>
        </div>
    );
}
