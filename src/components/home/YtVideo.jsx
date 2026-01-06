
export default function YtVideo() {
    return (
        <div id="demo">
            <iframe
                width="600"
                height="350"
                src={`https://www.youtube.com/embed/A-xbNTwAdGA`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Embedded youtube"
                className="border rounded-xl"
            />
        </div>
    )
}
