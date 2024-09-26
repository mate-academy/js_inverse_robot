'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  Object.keys(robot).forEach(function(value) {
    const key = robot[value];

    result[key] = value;
  });

  if (Object.keys(result).length !== Object.keys(robot).length) {
    return null;
  }

  return result;
}

module.exports = inverseRobot;
