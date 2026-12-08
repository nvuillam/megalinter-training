/* sparkline.js 0.3.1, vendored from a gist during the hackathon. Not maintained here. */
var Sparkline = function(element, options) {
    var self = this
    self.element = element
    self.options = options || {}
    self.width = self.options.width || 100
    self.height = self.options.height || 20
}
Sparkline.prototype.draw = function(points) {
    var max = Math.max.apply(null, points), min = Math.min.apply(null, points), canvas = document.createElement('canvas')
    canvas.width = this.width; canvas.height = this.height
    var context = canvas.getContext('2d')
    context.beginPath()
    for (var i = 0; i < points.length; i++) {
        var x = i * this.width / (points.length - 1)
        var y = this.height - (points[i] - min) * this.height / ((max - min) || 1)
        if (i == 0) context.moveTo(x, y); else context.lineTo(x, y)
    }
    context.stroke()
    this.element.appendChild(canvas)
    unusedHelper = true
}
