// Tempel di MakeCode (makecode.microbit.org) > mode JavaScript.
// Tambahkan extension "bluetooth". Di Project Settings pilih "No Pairing Required".
let cmd = ""
function berhenti() {
    pins.digitalWritePin(DigitalPin.P0, 0)
    pins.digitalWritePin(DigitalPin.P1, 0)
    pins.digitalWritePin(DigitalPin.P2, 0)
    pins.digitalWritePin(DigitalPin.P8, 0)
    basic.showIcon(IconNames.SmallSquare)
}
function gerak(a: number, b: number, c: number, d: number) {  // sesuaikan dengan driver motor
    pins.digitalWritePin(DigitalPin.P0, a)
    pins.digitalWritePin(DigitalPin.P1, b)
    pins.digitalWritePin(DigitalPin.P2, c)
    pins.digitalWritePin(DigitalPin.P8, d)
}
bluetooth.onBluetoothConnected(function () { basic.showIcon(IconNames.Yes) })
bluetooth.onBluetoothDisconnected(function () { berhenti(); basic.showIcon(IconNames.No) }) // fail-safe
bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    cmd = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    if (cmd == "F") { gerak(1, 0, 1, 0); basic.showArrow(ArrowNames.North) }
    else if (cmd == "B") { gerak(0, 1, 0, 1); basic.showArrow(ArrowNames.South) }
    else if (cmd == "L") { gerak(0, 1, 1, 0); basic.showArrow(ArrowNames.West) }
    else if (cmd == "R") { gerak(1, 0, 0, 1); basic.showArrow(ArrowNames.East) }
    else if (cmd == "S") { berhenti() }
})
bluetooth.startUartService()
basic.showIcon(IconNames.Heart)
