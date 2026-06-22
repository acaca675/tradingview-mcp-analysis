export function analyzeMistakes(

    reviews

) {

    const counter = {};

    for (

        const review
        of reviews

    ) {

        for (

            const note
            of review.notes

        ) {

            counter[note] =

                (
                    counter[note] || 0
                ) + 1;
        }
    }

    const results =

        Object.entries(
            counter
        )

        .map(

            ([note,count]) => ({

                note,

                count
            })
        )

        .sort(

            (a,b)=>

                b.count -
                a.count
        );

    return results;
}