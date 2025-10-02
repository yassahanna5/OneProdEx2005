/* 
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} from "./RTK/Slices/cartSlice";

export default function Cart() {
  const cart = useSelector((state) => state.cart) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ 
      padding: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
      }}>
        <h2 style={{ 
          fontSize: "28px",
          color: "#333",
          margin: 0
        }}>
          Shopping Cart 🛒
        </h2>
        <span style={{
          fontSize: "18px",
          color: "#666"
        }}>
          {cart.length} {cart.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {cart.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "12px"
        }}>
          <p style={{
            fontSize: "18px",
            color: "#666",
            margin: 0
          }}>
            Your cart is empty
          </p>
        </div>
      ) : (
        <>
          <div style={{
            display: "grid",
            gap: "20px"
          }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s",
                  ":hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                  }
                }}
              >
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "20px",
                  alignItems: "center"
                }}>
                  
                  <div style={{
                    display: "flex",
                    gap: "10px",
                    overflowX: "auto",
                    paddingBottom: "5px"
                  }}>
                    {item.images?.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${item.title} - Image ${index + 1}`}
                        style={{
                          width: "120px",
                          height: "120px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "2px solid #f0f0f0",
                          transition: "transform 0.2s",
                          ":hover": {
                            transform: "scale(1.05)"
                          }
                        }}
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/120";
                        }}
                      />
                    ))}
                  </div>

                   <div>
                    <h3 style={{
                      fontSize: "20px",
                      color: "#333",
                      margin: "0 0 8px 0"
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontSize: "18px",
                      color: "#0070ba",
                      fontWeight: "bold",
                      margin: 0
                    }}>
                      ${item.price}
                    </p>
                    <p style={{
                      fontSize: "14px",
                      color: "#666",
                      margin: "8px 0 0 0"
                    }}>
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                   <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "10px"
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      backgroundColor: "#f8f9fa",
                      padding: "5px",
                      borderRadius: "8px"
                    }}>
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        disabled={item.quantity === 1}
                        style={{
                          background: item.quantity === 1 ? "#e0e0e0" : "#0070ba",
                          color: "white",
                          border: "none",
                          width: "32px",
                          height: "32px",
                          borderRadius: "6px",
                          cursor: item.quantity === 1 ? "not-allowed" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          transition: "background 0.2s"
                        }}
                      >
                        -
                      </button>

                      <span style={{
                        fontSize: "16px",
                        fontWeight: "bold",
                        minWidth: "30px",
                        textAlign: "center"
                      }}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => dispatch(increaseQuantity(item.id))}
                        style={{
                          background: "#0070ba",
                          color: "white",
                          border: "none",
                          width: "32px",
                          height: "32px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          transition: "background 0.2s"
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      style={{
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "background 0.2s",
                        ":hover": {
                          background: "#c82333"
                        }
                      }}
                    >
                      Remove Item
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

           <div style={{
            marginTop: "30px",
            padding: "20px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <h3 style={{
                fontSize: "24px",
                color: "#333",
                margin: 0
              }}>
                Total: ${totalPrice.toFixed(2)}
              </h3>
            </div>

            <div style={{
              display: "flex",
              gap: "15px"
            }}>
              <button
                onClick={() => dispatch(clearCart())}
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "background 0.2s",
                  ":hover": {
                    background: "#c82333"
                  }
                }}
              >
                Clear Cart
              </button>
              
              <button
                onClick={() => navigate("/checkout")}
                style={{
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "background 0.2s",
                  ":hover": {
                    background: "#218838"
                  }
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}*/

 




































/*import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} from "./RTK/Slices/cartSlice";

export default function Cart() {
  const cart = useSelector((state) => state.cart) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // دالة للتحقق من إمكانية زيادة الكمية
  const canIncreaseQuantity = (item) => {
    return item.quantity < (item.stock || item.quantity || 0);
  };

  return (
    <div style={{ 
      padding: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px"
      }}>
        <h2 style={{ 
          fontSize: "28px",
          color: "#333",
          margin: 0
        }}>
          Shopping Cart 🛒
        </h2>
        <span style={{
          fontSize: "18px",
          color: "#666"
        }}>
          {cart.length} {cart.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {cart.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "12px"
        }}>
          <p style={{
            fontSize: "18px",
            color: "#666",
            margin: 0
          }}>
            Your cart is empty
          </p>
        </div>
      ) : (
        <>
          <div style={{
            display: "grid",
            gap: "20px"
          }}>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  padding: "20px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: "transform 0.2s",
                  ":hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
                  }
                }}
              >
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "20px",
                  alignItems: "center"
                }}>
                   <div style={{
                    display: "flex",
                    gap: "10px",
                    overflowX: "auto",
                    paddingBottom: "5px"
                  }}>
                    {item.images?.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${item.title} - Image ${index + 1}`}
                        style={{
                          width: "120px",
                          height: "120px",
                          objectFit: "cover",
                          borderRadius: "8px",
                          border: "2px solid #f0f0f0",
                          transition: "transform 0.2s",
                          ":hover": {
                            transform: "scale(1.05)"
                          }
                        }}
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/120";
                        }}
                      />
                    ))}
                  </div>

                   <div>
                    <h3 style={{
                      fontSize: "20px",
                      color: "#333",
                      margin: "0 0 8px 0"
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontSize: "18px",
                      color: "#0070ba",
                      fontWeight: "bold",
                      margin: 0
                    }}>
                      ${item.price}
                    </p>
                    <p style={{
                      fontSize: "14px",
                      color: "#666",
                      margin: "8px 0 0 0"
                    }}>
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <p style={{
                      fontSize: "14px",
                      color: "#888",
                      margin: "4px 0 0 0"
                    }}>
                      Stock: {item.stock || item.quantity || 0} units
                    </p>
                  </div>

                   <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "10px"
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      backgroundColor: "#f8f9fa",
                      padding: "5px",
                      borderRadius: "8px"
                    }}>
                      <button
                        onClick={() => dispatch(decreaseQuantity(item.id))}
                        disabled={item.quantity === 1}
                        style={{
                          background: item.quantity === 1 ? "#e0e0e0" : "#0070ba",
                          color: "white",
                          border: "none",
                          width: "32px",
                          height: "32px",
                          borderRadius: "6px",
                          cursor: item.quantity === 1 ? "not-allowed" : "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          transition: "background 0.2s"
                        }}
                      >
                        -
                      </button>

                      <span style={{
                        fontSize: "16px",
                        fontWeight: "bold",
                        minWidth: "30px",
                        textAlign: "center"
                      }}>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => {
                          if (canIncreaseQuantity(item)) {
                            dispatch(increaseQuantity({ productId: item.id, increaseBy: 1 }));
                          }
                        }}
                        disabled={!canIncreaseQuantity(item)}
                        style={{
                          background: canIncreaseQuantity(item) ? "#0070ba" : "#e0e0e0",
                          color: "white",
                          border: "none",
                          width: "32px",
                          height: "32px",
                          borderRadius: "6px",
                          cursor: canIncreaseQuantity(item) ? "pointer" : "not-allowed",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "18px",
                          transition: "background 0.2s"
                        }}
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      style={{
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        transition: "background 0.2s",
                        ":hover": {
                          background: "#c82333"
                        }
                      }}
                    >
                      Remove Item
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

           <div style={{
            marginTop: "30px",
            padding: "20px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <h3 style={{
                fontSize: "24px",
                color: "#333",
                margin: 0
              }}>
                Total: ${totalPrice.toFixed(2)}
              </h3>
            </div>

            <div style={{
              display: "flex",
              gap: "15px"
            }}>
              <button
                onClick={() => dispatch(clearCart())}
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "background 0.2s",
                  ":hover": {
                    background: "#c82333"
                  }
                }}
              >
                Clear Cart
              </button>
              
              <button
                onClick={() => navigate("/checkout")}
                style={{
                  background: "#28a745",
                  color: "white",
                  border: "none",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                  transition: "background 0.2s",
                  ":hover": {
                    background: "#218838"
                  }
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}*/























































 import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
} from "./RTK/Slices/cartSlice";

export default function Cart() {
  const cart = useSelector((state) => state.cart) || [];
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // دالة للتحقق من إمكانية زيادة الكمية - تم التصحيح
  const canIncreaseQuantity = (item) => {
    return item.quantity < (item.stock || 0); // إزالة item.quantity من المقارنة
  };

  return (
    <div className="container-fluid p-3 p-md-4 p-lg-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 mb-md-5">
        <h2 className="h2 mb-2 mb-md-0 text-dark">
          Shopping Cart 🛒
        </h2>
        <span className="text-muted fs-5">
          {cart.length} {cart.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-3">
          <p className="fs-5 text-muted mb-0">
            Your cart is empty
          </p>
        </div>
      ) : (
        <>
          <div className="row g-3 g-md-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="col-12"
              >
                <div className="card shadow-sm border-0 hover-card">
                  <div className="card-body">
                    <div className="row align-items-center">
                      {/* قسم الصور */}
                      <div className="col-12 col-md-4 col-lg-3 mb-3 mb-md-0">
                        <div className="d-flex overflow-auto pb-2 image-scroll">
                          {item.images?.map((image, index) => (
                            <img
                              key={index}
                              src={image}
                              alt={`${item.title} - Image ${index + 1}`}
                              className="img-fluid rounded me-2 image-hover"
                              style={{
                                width: "120px",
                                height: "120px",
                                objectFit: "cover"
                              }}
                              onError={(e) => {
                                e.target.src = "https://via.placeholder.com/120";
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* قسم التفاصيل */}
                      <div className="col-12 col-md-4 col-lg-5 mb-3 mb-md-0">
                        <h3 className="h5 text-dark mb-2">
                          {item.title}
                        </h3>
                        <p className="text-primary fs-5 fw-bold mb-1">
                          ${item.price}
                        </p>
                        <p className="text-muted mb-1">
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-secondary small mb-1">
                          Stock: {item.stock || 0} units
                        </p>
                        {/* إضافة رسالة توضيحية */}
                        {!canIncreaseQuantity(item) && (
                          <p className="text-danger small fst-italic mb-0">
                            Maximum stock reached
                          </p>
                        )}
                      </div>

                      {/* قسم الأزرار - تم التصحيح هنا */}
                      <div className="col-12 col-md-4 col-lg-4">
                        <div className="d-flex flex-column align-items-end gap-2">
                          <div className="d-flex align-items-center bg-light rounded p-2">
                            <button
                              onClick={() => dispatch(decreaseQuantity(item.id))}
                              disabled={item.quantity === 1}
                              className={`btn ${
                                item.quantity === 1 
                                  ? "btn-outline-secondary" 
                                  : "btn-primary"
                              } btn-sm px-3`}
                            >
                              -
                            </button>

                            <span className="fw-bold mx-3 min-width-30 text-center">
                              {item.quantity}
                            </span>

                            {/* التصحيح الرئيسي هنا: إرسال id مباشرة بدلاً من object */}
                            <button
                              onClick={() => {
                                if (canIncreaseQuantity(item)) {
                                  dispatch(increaseQuantity(item.id)); // إرسال id مباشرة
                                }
                              }}
                              disabled={!canIncreaseQuantity(item)}
                              className={`btn ${
                                canIncreaseQuantity(item) 
                                  ? "btn-primary" 
                                  : "btn-outline-secondary"
                              } btn-sm px-3`}
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="btn btn-danger btn-sm"
                          >
                            Remove Item
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* قسم المجموع والأزرار */}
          <div className="card bg-light border-0 mt-4 mt-md-5">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-12 col-md-6 mb-3 mb-md-0">
                  <h3 className="h4 text-dark mb-0">
                    Total: ${totalPrice.toFixed(2)}
                  </h3>
                </div>

                <div className="col-12 col-md-6">
                  <div className="d-flex flex-column flex-sm-row gap-2 justify-content-md-end">
                    <button
                      onClick={() => dispatch(clearCart())}
                      className="btn btn-danger flex-fill flex-sm-grow-0"
                    >
                      Clear Cart
                    </button>
                    
                    <button
                      onClick={() => navigate("/checkout")}
                      className="btn btn-success flex-fill flex-sm-grow-0"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Custom CSS */}
      <style>
        {`
          .hover-card {
            transition: transform 0.2s, box-shadow 0.2s;
          }
          .hover-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15) !important;
          }
          .image-hover {
            transition: transform 0.2s;
          }
          .image-hover:hover {
            transform: scale(1.05);
          }
          .image-scroll {
            scrollbar-width: thin;
            scrollbar-color: #ddd transparent;
          }
          .image-scroll::-webkit-scrollbar {
            height: 6px;
          }
          .image-scroll::-webkit-scrollbar-track {
            background: transparent;
          }
          .image-scroll::-webkit-scrollbar-thumb {
            background: #ddd;
            border-radius: 3px;
          }
          .min-width-30 {
            min-width: 30px;
          }
          
          /* Responsive adjustments */
          @media (max-width: 768px) {
            .card-body {
              padding: 1rem;
            }
            .image-scroll img {
              width: 100px !important;
              height: 100px !important;
            }
          }
          
          @media (max-width: 576px) {
            .container-fluid {
              padding: 1rem !important;
            }
            .image-scroll img {
              width: 80px !important;
              height: 80px !important;
            }
          }
        `}
      </style>
    </div>
  );
}