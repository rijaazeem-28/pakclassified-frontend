import { Modal, Button } from "react-bootstrap";

export default function DeletePost({ show, handleClose, id }) {

    async function handleAgree(id) {

        try {
            const res = await fetch(`http://localhost:4130/api/v1/ads/${id}`, {
                method: "DELETE"
            });

            const result = await res.json();

            console.log(result);
            if (!res.ok) {
                alert("Delete failed");
                alert(result.message);
                return;
            }
            alert("Post deleted successfully");
            handleClose();
            window.location.reload();
        } catch (error) {
            console.log(error);

        }

    }

    return (
        <Modal show={show} onHide={handleClose} centered>

            <Modal.Header closeButton>
                <Modal.Title>Delete Task </Modal.Title>
            </Modal.Header>

            <Modal.Body>

                <div>Are you sure you want to delete this post?</div>

                <div className="mt-3">
                    <Button variant="secondary" onClick={handleClose}>
                        Disagree
                    </Button>

                    <Button
                        variant="danger"
                        onClick={() => { handleAgree(id) }}
                        className="ms-2"
                    >
                        Agree
                    </Button>
                </div>

            </Modal.Body>

        </Modal>
    );
}