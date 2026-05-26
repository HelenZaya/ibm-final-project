from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

products = [
    {"id": 1, "name": "Toyota Camry", "category": "Sedan", "year": 2024},
    {"id": 2, "name": "Honda Civic", "category": "Compact", "year": 2024},
    {"id": 3, "name": "Ford Mustang", "category": "Sports", "year": 2024},
    {"id": 4, "name": "BMW 3 Series", "category": "Luxury", "year": 2024},
    {"id": 5, "name": "Mercedes C-Class", "category": "Luxury", "year": 2024},
]

@app.route('/api/products', methods=['GET'])
def get_products():
    return jsonify(products)

@app.route('/api/product/<int:product_id>', methods=['GET'])
def get_product(product_id):
    product = next((p for p in products if p['id'] == product_id), None)
    if product:
        return jsonify(product)
    return jsonify({"error": "Product not found"}), 404

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
