import styled from "styled-components"

const ProductDescriptionContainer = ({ className }) => {
    return (
        <div className={className}>
            <div className="title">Описание</div>
            <p className="description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio adipisci officiis deleniti dolor consequuntur? Numquam maxime consequatur maiores voluptatum, a ratione molestias officia at expedita blanditiis impedit aut porro tenetur!
                Culpa officia dignissimos nemo nihil aut amet eum, at odit blanditiis eos optio distinctio exercitationem architecto? Iure doloremque minus debitis delectus. Id, quo? Temporibus illum quo veritatis a id amet.
                Ut reprehenderit quos, quis dolor optio qui fuga mollitia nisi deleniti maxime modi esse, error eum. Laboriosam autem iure ex inventore corporis, impedit aliquam voluptates repellat id aspernatur incidunt magnam!
                Id fugit earum, repudiandae explicabo deleniti reprehenderit aliquid dicta adipisci beatae. Illum labore dicta expedita, doloribus, fugiat nam quidem aperiam quibusdam quas enim ab blanditiis minus consequuntur veniam ullam consectetur.
                Tenetur fugit qui obcaecati illo a velit enim. Iure necessitatibus perferendis facere asperiores explicabo incidunt, reiciendis temporibus eos totam. Hic ipsa sit quibusdam aspernatur tenetur perferendis est minus atque beatae.
                Distinctio magni porro nam, quidem minima ea quas quisquam, veritatis est et consectetur enim ullam eos at ex quaerat corporis dicta, inventore temporibus ducimus? Consequuntur architecto consequatur itaque eius illum.
                Dolorum dignissimos facilis nihil labore facere, illo rem voluptates eligendi nobis numquam, unde inventore velit quidem tenetur cum dolore in nisi odit molestiae quae enim? Ratione distinctio error laboriosam placeat!
                Aperiam cupiditate voluptatum quisquam non necessitatibus maiores sint in sequi fugiat tempore, quod quo, aspernatur saepe quaerat itaque voluptates assumenda commodi nam iste ipsum recusandae corrupti. Ad optio quidem nam!
                Fugit vel dignissimos placeat quis aliquid illo, blanditiis cum fuga animi dolorem ut a voluptas tempora optio numquam maiores doloribus at accusamus reprehenderit officiis veniam accusantium deleniti alias! Delectus, nobis.
                Minima, omnis assumenda. Porro voluptatem dolore, dolorum inventore ad quasi, odit ipsa quaerat cum quae soluta quia beatae. Odit tenetur iusto ratione blanditiis minus mollitia tempora quae, aspernatur at! Consequuntur.</p>
        </div>
    )
}


export const ProductDescription = styled(ProductDescriptionContainer)`
    width: 1026px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    .title {
        font-size: 32px;
        font-weight: 600;
    }

    .description {
        padding: 0 10px;
        text-align: justify;
    }
`